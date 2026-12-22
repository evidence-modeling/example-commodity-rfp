package dev.evidence.commodity;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static dev.evidence.commodity.Hal.link;
import static dev.evidence.commodity.Hal.links;

final class InquiryHal {
    static final String INQUIRIES = "/inquiries";
    static final String COLLECTION = "ev:inquiries";

    private InquiryHal() {}

    static String inquiryPath(String id) {
        return INQUIRIES + "/" + id;
    }

    static String quotationPath(String id) {
        return "/quotations/" + id;
    }

    static Map<String, ?> inquiry(Caller caller, Inquiry inquiry, boolean summary) {
        String path = inquiryPath(inquiry.id());
        Map<String, Object> links = links(path);
        links.put("collection", link(INQUIRIES));
        if (inquiry.quotation() != null) {
            links.put("ev:proposals", List.of(link(path + "/quotation")));
        } else if (Caller.QUOTER.equals(caller.role()) && inquiry.acceptsQuoteAt(caller.now())) {
            links.put("ev:propose-quotation", link(path + "/quotation"));
        }
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("id", inquiry.id());
        body.put("started_at", inquiry.startedAt().toString());
        body.put("expired_at", inquiry.expiredAt().toString());
        body.put("sku", inquiry.request().sku());
        body.put("quantity", inquiry.request().quantity());
        if (!summary && inquiry.request().skuId() != null) body.put("sku_id", inquiry.request().skuId());
        body.put("_links", links);
        return body;
    }

    static Map<String, ?> quotation(Caller caller, Inquiry inquiry) {
        Inquiry.Quotation quote = inquiry.requireQuotation();
        Map<String, Object> links = links(quotationPath(quote.id()));
        String path = inquiryPath(inquiry.id());
        String orders = path + "/quotation/commodity-orders";
        links.put("ev:rfp", link(path));
        if (quote.contractId() != null) {
            links.put("ev:contracts", List.of(link(orders)));
        } else if (Caller.INQUIRER.equals(caller.role()) && quote.acceptsSignatureAt(caller.now())) {
            links.put("ev:sign-commodity-order", link(orders));
        }
        return Map.of("id", quote.id(), "started_at", quote.startedAt().toString(),
                "expired_at", quote.expiredAt().toString(), "unit_price_minor", quote.unitPriceMinor(),
                "quoted_total_minor", quote.totalMinor(inquiry.request().quantity()), "_links", links);
    }

    static Map<String, ?> contractReference(Inquiry inquiry) {
        String id = inquiry.requireQuotation().contractId();
        if (id == null) throw Rejection.missing();
        return Map.of("id", id, "_links", links(Hal.contract(id)));
    }
}
