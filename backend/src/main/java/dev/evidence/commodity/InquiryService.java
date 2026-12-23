package dev.evidence.commodity;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static dev.evidence.commodity.Inquiry.*;

@Service
@Transactional(readOnly = true)
class InquiryService {
    private final InquiryStore inquiries;
    private final OrderStore orders;
    private final PriceCalculator prices;

    InquiryService(InquiryStore inquiries, OrderStore orders, PriceCalculator prices) {
        this.inquiries = inquiries;
        this.orders = orders;
        this.prices = prices;
    }

    @Transactional
    public Inquiry open(Caller caller, String key, Request request) {
        if (key == null || key.isBlank()) throw Rejection.malformed("询价时必须提供 Idempotency-Key。");
        return inquiries.open(caller.tenant(), key, Inquiry.open(request, caller.now()));
    }

    public List<Inquiry> page(Caller caller, String cursor, int limit) {
        caller.requireNegotiatingParty();
        return inquiries.page(caller.tenant(), cursor, limit + 1);
    }

    public Inquiry read(Caller caller, String inquiryId) {
        caller.requireNegotiatingParty();
        return inquiries.load(caller.tenant(), inquiryId, false);
    }

    public Inquiry byQuotation(Caller caller, String quotationId) {
        caller.requireNegotiatingParty();
        return inquiries.byQuotation(caller.tenant(), quotationId);
    }

    @Transactional
    public Inquiry quote(Caller caller, String inquiryId) {
        Inquiry inquiry = inquiries.load(caller.tenant(), inquiryId, true);
        inquiry.requireOpen(caller.now());
        Quotation quote = Quotation.issue(prices.price(inquiry.request().sku()), caller.now());
        quote.totalMinor(inquiry.request().quantity());
        inquiries.insert(caller.tenant(), inquiry.id(), quote);
        return new Inquiry(inquiry.id(), inquiry.request(), inquiry.startedAt(), inquiry.expiredAt(), quote);
    }

    @Transactional
    public Order sign(Caller caller, String inquiryId, Order.Terms terms) {
        Inquiry inquiry = inquiries.load(caller.tenant(), inquiryId, true);
        inquiry.requireMatchingTerms(caller.now(), terms);
        String quotationId = inquiry.quotation().id();
        // The quotation is the natural command key for a single linked order.
        Order order = orders.sign(caller, quotationId, terms);
        inquiries.attach(caller.tenant(), quotationId, order.id());
        return new Order(order.id(), order.signedAt(), order.terms(), quotationId, order.requests());
    }
}
