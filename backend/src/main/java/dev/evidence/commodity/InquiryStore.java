package dev.evidence.commodity;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

import static dev.evidence.commodity.Inquiry.*;
import static dev.evidence.commodity.JdbcTime.*;

@Repository
class InquiryStore {
    private static final String DETAIL = """
            SELECT i.id, i.sku, i.sku_id, i.quantity, i.started_at, i.expired_at,
                   q.id AS quotation_id, q.started_at AS quoted_at, q.expired_at AS quote_expiry,
                   q.unit_price_minor, q.contract_id
            FROM inquiries i LEFT JOIN quotations q ON q.tenant = i.tenant AND q.inquiry_id = i.id
            WHERE i.tenant = ? AND
            """;
    private final JdbcTemplate db;

    InquiryStore(JdbcTemplate db) {
        this.db = db;
    }

    Inquiry open(String tenant, String key, Inquiry inquiry) {
        Request request = inquiry.request();
        db.update("""
                INSERT INTO inquiries (tenant, id, idempotency_digest, sku, sku_id, quantity, started_at, expired_at)
                VALUES (?, ?, UNHEX(SHA2(?, 256)), ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE sequence_no = sequence_no
                """, tenant, inquiry.id(), key, request.sku(), request.skuId(), request.quantity(),
                utc(inquiry.startedAt()), utc(inquiry.expiredAt()));
        Inquiry saved = db.queryForObject(DETAIL + "i.idempotency_digest = UNHEX(SHA2(?, 256))",
                InquiryStore::map, tenant, key);
        if (!request.equals(saved.request())) {
            throw new Rejection(422, "idempotency.conflict", "同一个幂等键不能用于不同的询价内容。");
        }
        return saved;
    }

    List<Inquiry> page(String tenant, String cursor, int limit) {
        long before = Long.MAX_VALUE;
        if (cursor != null) {
            before = db.query("SELECT sequence_no FROM inquiries WHERE tenant = ? AND id = ?",
                    (rs, row) -> rs.getLong(1), tenant, cursor).stream().findFirst()
                    .orElseThrow(() -> Rejection.malformed("分页游标无效。"));
        }
        return db.query(DETAIL + "i.sequence_no < ? ORDER BY i.sequence_no DESC LIMIT ?",
                InquiryStore::map, tenant, before, limit);
    }

    Inquiry byQuotation(String tenant, String quotationId) {
        return db.query(DETAIL + "q.id = ?", InquiryStore::map, tenant, quotationId)
                .stream().findFirst().orElseThrow(Rejection::missing);
    }

    Inquiry load(String tenant, String id, boolean forUpdate) {
        if (forUpdate) {
            // Serialize both quotation and contract creation on the existing parent,
            // before opening a read snapshot or checking for an absent child.
            db.query("SELECT id FROM inquiries WHERE tenant = ? AND id = ? FOR UPDATE",
                    (rs, row) -> rs.getString(1), tenant, id).stream().findFirst().orElseThrow(Rejection::missing);
        }
        return db.query(DETAIL + "i.id = ?", InquiryStore::map, tenant, id)
                .stream().findFirst().orElseThrow(Rejection::missing);
    }

    void insert(String tenant, String inquiryId, Quotation quote) {
        db.update("""
                INSERT INTO quotations (tenant, id, inquiry_id, started_at, expired_at, unit_price_minor)
                VALUES (?, ?, ?, ?, ?, ?)
                """, tenant, quote.id(), inquiryId, utc(quote.startedAt()), utc(quote.expiredAt()), quote.unitPriceMinor());
    }

    void attach(String tenant, String quotationId, String contractId) {
        int updated = db.update("""
                UPDATE quotations SET contract_id = ? WHERE tenant = ? AND id = ? AND contract_id IS NULL
                """, contractId, tenant, quotationId);
        if (updated != 1) throw Rejection.conflict("该报价单已签约。");
    }

    private static Inquiry map(ResultSet rs, int row) throws SQLException {
        Request request = new Request(rs.getString("sku"), rs.getString("sku_id"), rs.getLong("quantity"));
        String quotationId = rs.getString("quotation_id");
        Quotation quote = quotationId == null ? null : new Quotation(quotationId, instant(rs, "quoted_at"),
                instant(rs, "quote_expiry"), rs.getLong("unit_price_minor"), rs.getString("contract_id"));
        return new Inquiry(rs.getString("id"), request, instant(rs, "started_at"), instant(rs, "expired_at"), quote);
    }
}
