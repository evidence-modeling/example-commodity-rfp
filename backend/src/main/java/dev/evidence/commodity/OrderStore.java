package dev.evidence.commodity;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static dev.evidence.commodity.JdbcTime.*;
import static dev.evidence.commodity.Order.*;

@Repository
class OrderStore {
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

    List<Order> page(String tenant, String cursor, int limit) {
        long before = Long.MAX_VALUE;
        if (cursor != null) {
            before = db.query("SELECT sequence_no FROM commodity_orders WHERE tenant = ? AND id = ?",
                    (rs, row) -> rs.getLong(1), tenant, cursor).stream().findFirst()
                    .orElseThrow(() -> Rejection.malformed("分页游标无效。"));
        }
        return db.query("""
                SELECT id, signed_at, sku, quantity, unit_price_minor, NULL AS quotation_id FROM commodity_orders
                WHERE tenant = ? AND sequence_no < ? ORDER BY sequence_no DESC LIMIT ?
                """, OrderStore::order, tenant, before, limit);
    }

    record SearchResult(long total, List<Order> rows) {}

    SearchResult search(String tenant, String sku, OrderSearchCursor.Position after, int limit) {
        String scope = " WHERE tenant = ?";
        List<Object> parameters = new ArrayList<>(6);
        parameters.add(tenant);
        if (!sku.isEmpty()) {
            // The table collation is case-sensitive but pads trailing spaces, unlike exact SKU matching.
            scope += " AND CAST(sku AS BINARY) = CAST(? AS BINARY)";
            parameters.add(sku);
        }
        long total = db.queryForObject("SELECT COUNT(*) FROM commodity_orders" + scope, Long.class, parameters.toArray());
        if (total == 0) return new SearchResult(0, List.of());

        if (after != null) {
            scope += " AND (signed_at < ? OR (signed_at = ? AND id > ?))";
            var signedAt = utc(after.signedAt());
            parameters.add(signedAt);
            parameters.add(signedAt);
            parameters.add(after.id());
        }
        parameters.add(limit);
        List<Order> rows = db.query("""
                SELECT id, signed_at, sku, quantity, unit_price_minor, NULL AS quotation_id FROM commodity_orders
                """ + scope + " ORDER BY signed_at DESC, id ASC LIMIT ?", OrderStore::order, parameters.toArray());
        return new SearchResult(total, rows);
    }

    String contractId(String tenant, Kind kind, String id, boolean confirmation) {
        String column = confirmation ? "confirmation_id" : "request_id";
        return db.query("SELECT contract_id FROM fulfillment_requests WHERE tenant = ? AND kind = ? AND "
                        + column + " = ?", (rs, row) -> rs.getString(1), tenant, kind.name(), id)
                .stream().findFirst().orElseThrow(Rejection::missing);
    }

    String sourceQuotationId(String tenant, String id) {
        // Project the persisted association, not a quotation representation or its terms.
        return db.query("""
                SELECT q.id
                FROM commodity_orders o LEFT JOIN quotations q ON q.tenant = o.tenant AND q.contract_id = o.id
                WHERE o.tenant = ? AND o.id = ?
                """, rs -> {
            if (!rs.next()) throw Rejection.missing();
            return rs.getString(1);
        }, tenant, id);
    }

    Map<String, String> fulfillmentStages(String tenant, String id) {
        return db.query("""
                SELECT r.kind, r.confirmation_id IS NOT NULL AS recorded
                FROM commodity_orders o LEFT JOIN fulfillment_requests r
                  ON r.tenant = o.tenant AND r.contract_id = o.id
                WHERE o.tenant = ? AND o.id = ?
                """, rs -> {
            if (!rs.next()) throw Rejection.missing();
            Map<String, String> stages = new LinkedHashMap<>();
            for (Kind kind : Kind.values()) stages.put(kind.slug(), "not-requested");
            do {
                String kind = rs.getString("kind");
                if (kind != null) stages.put(Kind.valueOf(kind).slug(), rs.getBoolean("recorded") ? "recorded" : "awaiting-receipt");
            } while (rs.next());
            return stages;
        }, tenant, id);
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
