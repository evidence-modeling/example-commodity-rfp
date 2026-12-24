package dev.evidence.commodity;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowCallbackHandler;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;
import java.util.function.UnaryOperator;

import static dev.evidence.commodity.JdbcTime.instant;
import static dev.evidence.commodity.JdbcTime.utc;

@Service
class WorkspaceQuery {
    private static final int LIMIT = 20;
    private static final Comparator<Instant> DEADLINES = Comparator.nullsLast(Comparator.naturalOrder());
    private static final Comparator<Item> ORDER = (left, right) -> compare(left.deadline(), left.id(), left.rel(), right);
    private final JdbcTemplate db;

    WorkspaceQuery(JdbcTemplate db) {
        this.db = db;
    }

    record Item(String id, String sku, String rel, String href, Instant at, Instant deadline) {}
    record Page(long total, List<Item> items) {}

    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public Page read(Caller caller, String filter) {
        if (!caller.negotiatingParty() && !caller.tradingParty()) throw Rejection.forbidden();
        if (filter != null) {
            if (!filter.equals("quoted")) throw Rejection.malformed("未知的工作台筛选条件。");
            if (!Caller.INQUIRER.equals(caller.role())) throw Rejection.forbidden();
            return quoted(caller.tenant());
        }

        var actions = new Actions();
        if (Caller.QUOTER.equals(caller.role())) {
            negotiationActions(caller, actions, "ev:propose-quotation", """
                    SELECT i.id, i.id AS parent_id, i.sku, i.started_at, i.expired_at
                    FROM inquiries i LEFT JOIN quotations q ON q.tenant = i.tenant AND q.inquiry_id = i.id
                    WHERE i.tenant = ? AND q.id IS NULL AND i.expired_at >= ?
                    """);
        } else if (Caller.INQUIRER.equals(caller.role())) {
            negotiationActions(caller, actions, "ev:sign-commodity-order", """
                    SELECT q.id, i.id AS parent_id, i.sku, q.started_at, q.expired_at
                    FROM quotations q JOIN inquiries i ON i.tenant = q.tenant AND i.id = q.inquiry_id
                    WHERE q.tenant = ? AND q.contract_id IS NULL AND q.expired_at >= ?
                    """);
        } else {
            for (Kind kind : Kind.values()) {
                if (kind.canRequest(caller)) requestActions(caller, kind, actions);
                if (kind.canConfirm(caller)) confirmationActions(caller, kind, actions);
            }
        }
        return new Page(actions.total, actions.items.stream().sorted(ORDER).toList());
    }

    private Page quoted(String tenant) {
        return db.query("""
                SELECT q.id, q.inquiry_id, i.sku, q.started_at, q.expired_at, q.total
                FROM (
                    SELECT tenant, id, inquiry_id, started_at, expired_at, COUNT(*) OVER () AS total
                    FROM quotations WHERE tenant = ? ORDER BY expired_at, id LIMIT ?
                ) q JOIN inquiries i ON i.tenant = q.tenant AND i.id = q.inquiry_id
                ORDER BY q.expired_at, q.id
                """, rs -> {
            long total = 0;
            List<Item> items = new ArrayList<>(LIMIT);
            while (rs.next()) {
                total = rs.getLong("total");
                items.add(new Item(rs.getString("id"), rs.getString("sku"), "ev:proposals",
                        InquiryHal.inquiryPath(rs.getString("inquiry_id")),
                        instant(rs, "started_at"), instant(rs, "expired_at")));
            }
            return new Page(total, items);
        }, tenant, LIMIT);
    }

    private void negotiationActions(Caller caller, Actions actions, String rel, String sql) {
        windowActions(caller, actions, rel, InquiryHal::inquiryPath, sql, caller.tenant(), utc(caller.now()));
    }

    private void requestActions(Caller caller, Kind kind, Actions actions) {
        boolean needsPayment = kind.requiresPayment();
        String paidAtColumn = needsPayment ? "p.confirmed_at" : "NULL";
        String paidJoin = needsPayment ? """
                JOIN fulfillment_requests p ON p.tenant = o.tenant AND p.contract_id = o.id
                    AND p.kind = 'PAYMENT' AND p.confirmation_id IS NOT NULL
                """ : "";
        String sql = """
                SELECT o.id, o.id AS parent_id, o.sku, o.signed_at, %s AS paid_at
                FROM commodity_orders o
                LEFT JOIN fulfillment_requests r ON r.tenant = o.tenant AND r.contract_id = o.id AND r.kind = ?
                %s
                WHERE o.tenant = ? AND r.request_id IS NULL
                """.formatted(paidAtColumn, paidJoin);
        String rel = "ev:request-" + kind.slug();
        stream(sql, rs -> {
            Instant signedAt = instant(rs, "signed_at");
            Instant paidAt = needsPayment ? instant(rs, "paid_at") : null;
            if (Order.requestBlock(kind, caller.now(), signedAt, false, paidAt) == null) {
                actions.add(rs, rel, Hal::contract, needsPayment ? paidAt : signedAt, null);
            }
        }, kind.name(), caller.tenant());
    }

    private void confirmationActions(Caller caller, Kind kind, Actions actions) {
        windowActions(caller, actions, "ev:confirm-" + kind.slug(), Hal::contract, """
                SELECT r.request_id AS id, o.id AS parent_id, o.sku, r.started_at, r.expired_at
                FROM fulfillment_requests r JOIN commodity_orders o ON o.tenant = r.tenant AND o.id = r.contract_id
                WHERE r.tenant = ? AND r.kind = ? AND r.confirmation_id IS NULL AND r.expired_at >= ?
                """, caller.tenant(), kind.name(), utc(caller.now()));
    }

    private void windowActions(Caller caller, Actions actions, String rel, UnaryOperator<String> parentPath,
                               String sql, Object... parameters) {
        stream(sql, rs -> {
            Instant at = instant(rs, "started_at");
            Instant deadline = instant(rs, "expired_at");
            if (ActionWindow.includes(caller.now(), at, deadline)) actions.add(rs, rel, parentPath, at, deadline);
        }, parameters);
    }

    private void stream(String sql, RowCallbackHandler row, Object... parameters) {
        db.query(connection -> {
            // Connector/J streams forward-only results with this fetch size; exact totals do not buffer history.
            var statement = connection.prepareStatement(sql, ResultSet.TYPE_FORWARD_ONLY, ResultSet.CONCUR_READ_ONLY);
            statement.setFetchSize(Integer.MIN_VALUE);
            for (int i = 0; i < parameters.length; i++) statement.setObject(i + 1, parameters[i]);
            return statement;
        }, row);
    }

    private static int compare(Instant deadline, String id, String rel, Item right) {
        int time = DEADLINES.compare(deadline, right.deadline());
        if (time != 0) return time;
        int document = id.compareTo(right.id());
        return document == 0 ? rel.compareTo(right.rel()) : document;
    }

    private static final class Actions {
        private final PriorityQueue<Item> items = new PriorityQueue<>(LIMIT, ORDER.reversed());
        private long total;

        void add(ResultSet rs, String rel, UnaryOperator<String> parentPath, Instant at, Instant deadline)
                throws SQLException {
            total++;
            String id = rs.getString("id");
            if (items.size() == LIMIT) {
                if (compare(deadline, id, rel, items.element()) >= 0) return;
                items.remove();
            }
            items.add(new Item(id, rs.getString("sku"), rel, parentPath.apply(rs.getString("parent_id")), at, deadline));
        }
    }
}
