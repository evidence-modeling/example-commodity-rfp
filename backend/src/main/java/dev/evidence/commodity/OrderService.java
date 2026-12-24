package dev.evidence.commodity;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.function.BiFunction;

import static dev.evidence.commodity.Order.*;

@Service
@Transactional(readOnly = true)
class OrderService {
    private final OrderStore store;
    private final InvoiceIssuer issuer;

    OrderService(OrderStore store, InvoiceIssuer issuer) {
        this.store = store;
        this.issuer = issuer;
    }

    @Transactional
    public Order sign(Caller caller, String key, Terms terms) {
        if (key == null || key.isBlank()) throw Rejection.malformed("签约时必须提供 Idempotency-Key。");
        terms.totalMinor();
        return store.sign(caller, key, terms);
    }

    public List<Order> page(Caller caller, String cursor, int limit, OrderSource source) {
        caller.requireTradingParty();
        return store.page(caller.tenant(), source == null ? cursor : source.anchor(cursor), limit + 1,
                source == null ? OrderSource.ALL : source);
    }

    public Order read(Caller caller, String id) {
        caller.requireTradingParty();
        return store.load(caller.tenant(), id, false);
    }

    public Order readChild(Caller caller, Kind kind, String id, boolean confirmation) {
        caller.requireTradingParty();
        String contractId = store.contractId(caller.tenant(), kind, id, confirmation);
        return store.load(caller.tenant(), contractId, false);
    }

    @Transactional
    public Fulfillment open(Caller caller, String contractId, Kind kind) {
        Order order = store.load(caller.tenant(), contractId, true);
        Fulfillment request = order.open(kind, caller.now());
        store.open(caller.tenant(), contractId, kind, request);
        return request;
    }

    record Recorded(Order order, Confirmation result) {}

    @Transactional
    public Recorded pay(Caller caller, String contractId, String proof) {
        return confirm(caller, contractId, Kind.PAYMENT,
                (order, request) -> new Payment(proof, order.terms().totalMinor()));
    }

    @Transactional
    public Recorded deliver(Caller caller, String contractId, Delivery delivery) {
        return confirm(caller, contractId, Kind.DELIVERY, (order, request) -> delivery);
    }

    @Transactional
    public Recorded issue(Caller caller, String contractId) {
        return confirm(caller, contractId, Kind.INVOICE, (order, request) -> {
            Payment payment = (Payment) order.request(Kind.PAYMENT).confirmation().details();
            return issuer.issue(request.id(), payment);
        });
    }

    private Recorded confirm(Caller caller, String contractId, Kind kind,
                             BiFunction<Order, Fulfillment, Details> produce) {
        Order order = store.load(caller.tenant(), contractId, true);
        Fulfillment request = order.awaitingConfirmation(kind, caller.now());
        Confirmation result = new Confirmation(UUID.randomUUID().toString(), caller.now(), produce.apply(order, request));
        store.confirm(caller.tenant(), request.id(), result);
        return new Recorded(order, result);
    }
}
