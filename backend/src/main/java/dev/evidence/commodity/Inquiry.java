package dev.evidence.commodity;

import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.UUID;

record Inquiry(String id, Request request, Instant startedAt, Instant expiredAt, Quotation quotation) {
    record Request(String sku, String skuId, long quantity) {}

    static Inquiry open(Request request, Instant now) {
        return new Inquiry(UUID.randomUUID().toString(), request, now, now.plus(Duration.ofHours(72)), null);
    }

    boolean acceptsQuoteAt(Instant now) {
        return quotation == null && !now.isBefore(startedAt) && !now.isAfter(expiredAt);
    }

    void requireOpen(Instant now) {
        if (quotation != null) throw Rejection.conflict("该询价书已有报价单。");
        if (!acceptsQuoteAt(now)) {
            throw new Rejection(409, "guard.rejected", "当前时间不在询价有效期内。",
                    Map.of("failedRuleRef", "rule.quotation-window"));
        }
    }

    Quotation requireQuotation() {
        if (quotation == null) throw Rejection.missing();
        return quotation;
    }

    record Quotation(String id, Instant startedAt, Instant expiredAt, long unitPriceMinor, String contractId) {
        static Quotation issue(long price, Instant now) {
            return new Quotation(UUID.randomUUID().toString(), now, now.plus(Duration.ofHours(48)), price, null);
        }

        boolean acceptsSignatureAt(Instant now) {
            return contractId == null && !now.isBefore(startedAt) && !now.isAfter(expiredAt);
        }

        long totalMinor(long quantity) {
            try {
                return Math.multiplyExact(quantity, unitPriceMinor);
            } catch (ArithmeticException overflow) {
                throw new Rejection(422, "derivation.failed", "整单报价超出金额范围。",
                        Map.of("failedRuleRef", "rule.quoted-total"));
            }
        }
    }

    void requireMatchingTerms(Instant now, Order.Terms terms) {
        Quotation quote = requireQuotation();
        if (quote.contractId() != null) throw Rejection.conflict("该报价单已签约。");
        if (!quote.acceptsSignatureAt(now) || quote.unitPriceMinor() != terms.unitPriceMinor()) {
            throw new Rejection(409, "guard.rejected", "请在报价有效期内按报价单价签约。",
                    Map.of("failedRuleRef", "rule.quoted-price"));
        }
        if (!request.sku().equals(terms.sku()) || request.quantity() != terms.quantity()) {
            throw new Rejection(409, "guard.rejected", "货号和数量必须与询价书一致。");
        }
    }
}
