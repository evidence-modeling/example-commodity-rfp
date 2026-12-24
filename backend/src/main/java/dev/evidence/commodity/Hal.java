package dev.evidence.commodity;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

import static dev.evidence.commodity.Order.*;

final class Hal {
    static final String ORDERS = "/commodity-orders";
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

    record Page(String path, String cursor, String size, int limit, String fixedQuery) {
        static Page parse(String path, String cursor, String size) {
            return parse(path, cursor, size, null);
        }

        static Page parse(String path, String cursor, String size, String fixedQuery) {
            int limit = 20;
            if (size != null) {
                if (!size.matches("[1-9][0-9]?|100")) throw Rejection.malformed("limit 必须是 1 至 100 的整数。");
                limit = Integer.parseInt(size);
            }
            return new Page(path, cursor, size, limit, fixedQuery);
        }

        private String href(String query) {
            if (fixedQuery != null) query = query.isEmpty() ? fixedQuery : query + "&" + fixedQuery;
            return query.isEmpty() ? path : path + "?" + query;
        }

        <T> Map<String, ?> render(String rel, List<T> rows, Function<T, String> token,
                                  Function<T, Map<String, ?>> summary) {
            String query = cursor == null ? "" : "cursor=" + cursor;
            if (size != null) query += (query.isEmpty() ? "" : "&") + "limit=" + limit;
            String next = rows.size() > limit ? token.apply(rows.get(limit - 1)) : null;
            Map<String, Object> links = links(href(query));
            links.put("first", link(href("limit=" + limit)));
            String search = fixedQuery == null ? path + "{?cursor,limit}" : href("") + "{&cursor,limit}";
            links.put("search", Map.of("href", search, "templated", true));
            if (next != null) links.put("next", link(href("cursor=" + next + "&limit=" + limit)));
            Map<String, Object> body = new LinkedHashMap<>();
            body.put("_links", links);
            body.put("_embedded", Map.of(rel, rows.stream().limit(limit).map(summary).toList()));
            body.put("nextCursor", next);
            return body;
        }
    }

    static Map<String, ?> page(List<Order> orders, Page page, OrderSource source) {
        Function<Order, String> token = source == null ? Order::id : order -> source.cursor(order.id());
        return page.render(COLLECTION, orders, token, order -> terms(order, links(contract(order.id()))));
    }

    static Map<String, ?> order(Caller caller, Order order) {
        Map<String, Object> links = links(contract(order.id()));
        links.put("collection", link(ORDERS));
        if (order.quotationId() != null) links.put("ev:proposal", link(InquiryHal.quotationPath(order.quotationId())));
        for (Kind kind : Kind.values()) {
            String path = contract(order.id()) + "/" + kind.slug();
            if (order.requests().containsKey(kind)) {
                links.put("ev:child-" + kind.slug(), link(path));
            } else if (kind.canRequest(caller)) {
                links.put("ev:request-" + kind.slug(), link(path));
            }
        }
        return terms(order, links);
    }

    private static Map<String, ?> terms(Order order, Map<String, Object> links) {
        Terms terms = order.terms();
        return Map.of("id", order.id(), "signed_at", order.signedAt().toString(), "sku", terms.sku(),
                "quantity", terms.quantity(), "unit_price_minor", terms.unitPriceMinor(),
                "total_amount_minor", terms.totalMinor(), "_links", links);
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
            for (Kind next : List.of(Kind.DELIVERY, Kind.INVOICE)) {
                if (next.canRequest(caller) && !order.requests().containsKey(next)) {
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
