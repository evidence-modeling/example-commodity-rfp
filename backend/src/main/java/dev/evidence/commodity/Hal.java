package dev.evidence.commodity;

import org.springframework.web.util.UriUtils;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

import static dev.evidence.commodity.Order.*;
import static java.nio.charset.StandardCharsets.UTF_8;

final class Hal {
    static final String ORDERS = "/commodity-orders";
    static final String APP_ORDERS = "/app/orders";
    private static final String COLLECTION = "ev:commodity-orders";
    private static final List<?> CURIES = List.of(Map.of(
            "name", "ev", "href", "https://evidence.local/rels/{rel}", "templated", true));

    private Hal() {}

    static Map<String, String> link(String href) {
        return Map.of("href", href);
    }

    static Map<String, Object> links(String self) {
        Map<String, Object> links = new LinkedHashMap<>();
        links.put("self", link(self));
        links.put("curies", CURIES);
        if (!self.equals("/")) links.put("start", link("/"));
        return links;
    }

    static Map<String, ?> root(Caller caller) {
        Map<String, Object> links = links("/");
        links.put("service-desc", Map.of("href", "/openapi.json", "type", "application/json"));
        if (caller.tradingParty()) {
            links.put(COLLECTION, link(ORDERS));
            links.put("ev:sign-commodity-order", link(ORDERS));
        }
        if (caller.negotiatingParty()) {
            links.put(InquiryHal.COLLECTION, link(InquiryHal.INQUIRIES));
            if (Caller.INQUIRER.equals(caller.role())) links.put("ev:open-inquiry", link(InquiryHal.INQUIRIES));
        }
        return Map.of("_links", links);
    }

    static String contract(String id) {
        return ORDERS + "/" + id;
    }

    static String requestPath(Kind kind, String id) {
        return "/" + kind.slug() + "-requests/" + id;
    }

    static String resultPath(Kind kind, String id) {
        return "/" + kind.slug() + "-confirmations/" + id;
    }

    static int pageLimit(String size) {
        if (size == null) return 20;
        if (!size.matches("[1-9][0-9]?|100")) throw Rejection.malformed("limit 必须是 1 至 100 的整数。");
        return Integer.parseInt(size);
    }

    record Page(String path, String self, String cursor, int limit) {
        static Page parse(String path, String cursor, String size) {
            int limit = pageLimit(size);
            String self = path;
            if (cursor != null) self += "?cursor=" + cursor;
            if (size != null) self += (cursor == null ? "?" : "&") + "limit=" + limit;
            return new Page(path, self, cursor, limit);
        }

        <T> Map<String, ?> render(String rel, List<T> rows, Function<T, String> id, Function<T, Map<String, ?>> summary) {
            String next = rows.size() > limit ? id.apply(rows.get(limit - 1)) : null;
            Map<String, Object> links = links(self);
            links.put("first", link(path + "?limit=" + limit));
            links.put("search", Map.of("href", path + "{?cursor,limit}", "templated", true));
            if (next != null) links.put("next", link(path + "?cursor=" + next + "&limit=" + limit));
            Map<String, Object> body = new LinkedHashMap<>();
            body.put("_links", links);
            body.put("_embedded", Map.of(rel, rows.stream().limit(limit).map(summary).toList()));
            body.put("nextCursor", next);
            return body;
        }
    }

    static Map<String, ?> page(List<Order> orders, Page page) {
        return page.render(COLLECTION, orders, Order::id, order -> terms(order, links(contract(order.id()))));
    }

    static Map<String, ?> appOrders(OrderService.AppPage page) {
        String query = APP_ORDERS + "?limit=" + page.limit();
        if (!page.sku().isEmpty()) query += "&sku=" + UriUtils.encode(page.sku(), UTF_8);
        Map<String, Object> links = links(page.cursor() == null ? query : query + "&cursor=" + page.cursor());
        links.put("first", link(query));
        links.put("search", Map.of("href", APP_ORDERS + "{?sku,cursor,limit}", "templated", true));
        if (page.next() != null) links.put("next", link(query + "&cursor=" + page.next()));
        return Map.of("_links", links, "_embedded", Map.of(COLLECTION, page.rows().stream()
                .map(order -> summary(order, Map.of("self", link(contract(order.id()))))).toList()), "total", page.total());
    }

    static Map<String, ?> signingReceipt(Caller caller, Order order) {
        return orderRepresentation(caller, order, true);
    }

    static Map<String, ?> order(Caller caller, Order order) {
        return orderRepresentation(caller, order, false);
    }

    private static Map<String, ?> orderRepresentation(Caller caller, Order order, boolean signingReceipt) {
        Map<String, Object> links = links(contract(order.id()));
        links.put("collection", link(ORDERS));
        if (order.quotationId() != null) links.put("ev:proposal", link(InquiryHal.quotationPath(order.quotationId())));
        for (Kind kind : Kind.values()) {
            String path = contract(order.id()) + "/" + kind.slug();
            if (order.requests().containsKey(kind)) {
                links.put("ev:child-" + kind.slug(), link(path));
            } else if (signingReceipt ? kind.canRequest(caller) : order.canOpen(caller, kind)) {
                // The published signing response exposes discovery; only a fresh detail advertises eligibility.
                links.put("ev:request-" + kind.slug(), link(path));
            }
        }
        return terms(order, links);
    }

    private static Map<String, ?> terms(Order order, Map<String, Object> links) {
        Map<String, Object> body = summary(order, links);
        body.put("unit_price_minor", order.terms().unitPriceMinor());
        return body;
    }

    private static Map<String, Object> summary(Order order, Map<String, ?> links) {
        Terms terms = order.terms();
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("id", order.id());
        body.put("signed_at", order.signedAt().toString());
        body.put("sku", terms.sku());
        body.put("quantity", terms.quantity());
        body.put("total_amount_minor", terms.totalMinor());
        body.put("_links", links);
        return body;
    }

    static Map<String, ?> request(Caller caller, String contractId, Kind kind, Fulfillment request, String state) {
        Map<String, Object> links = links(requestPath(kind, request.id()));
        links.put("ev:contract", link(contract(contractId)));
        String path = contract(contractId) + "/" + kind.slug() + "/confirmation";
        if (request.result() != null) {
            links.put("ev:confirmations", link(path));
            links.put("ev:result", link(resultPath(kind, request.result().id())));
        } else if (kind.canConfirm(caller) && request.includes(caller.now())) {
            links.put("ev:confirm-" + kind.slug(), link(path));
        }
        return Map.of("id", request.id(), "started_at", request.startedAt().toString(),
                "expired_at", request.expiredAt().toString(), "requestState", state, "_links", links);
    }

    static Map<String, ?> result(Caller caller, Order order, Kind kind, Confirmation result) {
        Map<String, Object> links = links(resultPath(kind, result.id()));
        links.put("ev:contract", link(contract(order.id())));
        links.put("ev:request", link(requestPath(kind, order.request(kind).id())));
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("id", result.id());
        body.put("confirmed_at", result.confirmedAt().toString());
        if (result.details() instanceof Payment payment) {
            body.put("payment_proof_id", payment.paymentProofId());
            body.put("paid_minor", payment.paidMinor());
            // On POST the locked order snapshot predates this confirmation; GET supplies the same receipt.
            for (Kind next : List.of(Kind.DELIVERY, Kind.INVOICE)) {
                if (next.canRequest(caller) && Order.requestBlock(next, caller.now(), order.signedAt(),
                        order.requests().containsKey(next), result.confirmedAt()) == null) {
                    links.put("ev:request-" + next.slug(), link(contract(order.id()) + "/" + next.slug()));
                }
            }
        } else if (result.details() instanceof Delivery delivery) {
            body.put("dispatch_note_id", delivery.dispatchNoteId());
            body.put("delivered_quantity", delivery.deliveredQuantity());
        } else if (result.details() instanceof Invoice invoice) {
            body.put("invoice_number", invoice.invoiceNumber());
            body.put("invoiced_minor", invoice.invoicedMinor());
        }
        body.put("_links", links);
        return body;
    }
}
