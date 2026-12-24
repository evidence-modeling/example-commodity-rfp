package dev.evidence.commodity;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static dev.evidence.commodity.JdbcTime.*;
import static dev.evidence.commodity.Order.*;

@Repository
class OrderStore {
    private static final String LINKED_QUOTATION = """
            EXISTS (SELECT 1 FROM quotations q WHERE q.tenant = o.tenant AND q.contract_id = o.id)
            """;
    private final JdbcTemplate db;

    OrderStore(JdbcTemplate db) {
        this.db = db;
    }

    // InnoDB serializes concurrent signers on the unique command key. An existing
    // command keeps its original identity, time and terms, even on a retry.
    Order sign(Caller caller, String key, Terms terms) {
        db.update("""
                INSERT INTO commodity_orders
                    (tenant, id, signer, idempotency_digest, signed_at, sku, quantity, unit_price_minor)
                VALUES (?, ?, ?, UNHEX(SHA2(?, 256)), ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE sequence_no = sequence_no
                """, caller.tenant(), UUID.randomUUID().toString(), caller.role(), key,
                utc(caller.now()), terms.sku(), terms.quantity(), terms.unitPriceMinor());
        Order order = db.queryForObject("""
                SELECT id, signed_at, sku, quantity, unit_price_minor, NULL AS quotation_id FROM commodity_orders
                WHERE tenant = ? AND signer = ? AND idempotency_digest = UNHEX(SHA2(?, 256))
                """, OrderStore::order, caller.tenant(), caller.role(), key);
        if (!terms.equals(order.terms())) {
            throw new Rejection(422, "idempotency.conflict", "同一个幂等键不能用于不同的签约内容。");
        }
        return order;
    }

    List<Order> page(String tenant, OrderSource source, String anchor, int limit) {
        String sourceFilter = switch (source) {
            case LEGACY, ALL -> "";
            case DIRECT -> " AND NOT " + LINKED_QUOTATION;
            case QUOTATION -> " AND " + LINKED_QUOTATION;
        };
        long before = Long.MAX_VALUE;
        if (anchor != null) {
            before = db.query("SELECT o.sequence_no FROM commodity_orders o WHERE o.tenant = ? AND o.id = ?"
                            + sourceFilter,
                    (rs, row) -> rs.getLong(1), tenant, anchor).stream().findFirst()
                    .orElseThrow(() -> Rejection.malformed("分页游标无效。"));
        }
        return db.query("""
                SELECT o.id, o.signed_at, o.sku, o.quantity, o.unit_price_minor, NULL AS quotation_id
                FROM commodity_orders o WHERE o.tenant = ? AND o.sequence_no < ?
                """ + sourceFilter + " ORDER BY o.sequence_no DESC LIMIT ?", OrderStore::order, tenant, before, limit);
    }

    String contractId(String tenant, Kind kind, String id, boolean confirmation) {
        String column = confirmation ? "confirmation_id" : "request_id";
        return db.query("SELECT contract_id FROM fulfillment_requests WHERE tenant = ? AND kind = ? AND "
                        + column + " = ?", (rs, row) -> rs.getString(1), tenant, kind.name(), id)
                .stream().findFirst().orElseThrow(Rejection::missing);
    }

    Order load(String tenant, String id, boolean forUpdate) {
        // Writers lock the contract before reading any of its singleton children.
        String query = forUpdate ? """
                SELECT id, signed_at, sku, quantity, unit_price_minor, NULL AS quotation_id FROM commodity_orders
                WHERE tenant = ? AND id = ? FOR UPDATE
                """ : """
                SELECT o.id, o.signed_at, o.sku, o.quantity, o.unit_price_minor, q.id AS quotation_id
                FROM commodity_orders o LEFT JOIN quotations q ON q.tenant = o.tenant AND q.contract_id = o.id
                WHERE o.tenant = ? AND o.id = ?
                """;
        Order order = db.query(query, OrderStore::order, tenant, id)
                .stream().findFirst().orElseThrow(Rejection::missing);
        Map<Kind, Fulfillment> requests = new EnumMap<>(Kind.class);
        db.query("SELECT * FROM fulfillment_requests WHERE tenant = ? AND contract_id = ?", rs -> {
            Kind kind = Kind.valueOf(rs.getString("kind"));
            String confirmationId = rs.getString("confirmation_id");
            Confirmation result = confirmationId == null ? null : new Confirmation(confirmationId,
                    instant(rs, "confirmed_at"), details(kind, rs));
            requests.put(kind, new Fulfillment(rs.getString("request_id"), instant(rs, "started_at"),
                    instant(rs, "expired_at"), result));
        }, tenant, id);
        return new Order(order.id(), order.signedAt(), order.terms(), order.quotationId(), requests);
    }

    void open(String tenant, String contractId, Kind kind, Fulfillment request) {
        db.update("""
                INSERT INTO fulfillment_requests (tenant, contract_id, kind, request_id, started_at, expired_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """, tenant, contractId, kind.name(), request.id(), utc(request.startedAt()), utc(request.expiredAt()));
    }

    void confirm(String tenant, String requestId, Confirmation result) {
        Details details = result.details();
        int updated = db.update("""
                UPDATE fulfillment_requests SET confirmation_id = ?, confirmed_at = ?,
                    payment_proof_id = ?, paid_minor = ?, dispatch_note_id = ?, delivered_quantity = ?,
                    invoice_number = ?, invoiced_minor = ?
                WHERE tenant = ? AND request_id = ? AND confirmation_id IS NULL
                """, result.id(), utc(result.confirmedAt()),
                details instanceof Payment p ? p.paymentProofId() : null,
                details instanceof Payment p ? p.paidMinor() : null,
                details instanceof Delivery d ? d.dispatchNoteId() : null,
                details instanceof Delivery d ? d.deliveredQuantity() : null,
                details instanceof Invoice i ? i.invoiceNumber() : null,
                details instanceof Invoice i ? i.invoicedMinor() : null, tenant, requestId);
        if (updated != 1) throw Rejection.conflict("该申请已有确认凭证。");
    }

    private static Order order(ResultSet rs, int row) throws SQLException {
        Terms terms = new Terms(rs.getString("sku"), rs.getLong("quantity"), rs.getLong("unit_price_minor"));
        return new Order(rs.getString("id"), instant(rs, "signed_at"), terms, rs.getString("quotation_id"), Map.of());
    }

    private static Details details(Kind kind, ResultSet rs) throws SQLException {
        return switch (kind) {
            case PAYMENT -> new Payment(rs.getString("payment_proof_id"), rs.getLong("paid_minor"));
            case DELIVERY -> new Delivery(rs.getString("dispatch_note_id"), rs.getLong("delivered_quantity"));
            case INVOICE -> new Invoice(rs.getString("invoice_number"), rs.getLong("invoiced_minor"));
        };
    }

}
