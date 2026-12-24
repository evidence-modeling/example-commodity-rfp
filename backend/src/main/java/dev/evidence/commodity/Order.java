package dev.evidence.commodity;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

record Order(String id, Instant signedAt, Terms terms, String quotationId, Map<Kind, Fulfillment> requests) {
    record Terms(String sku, long quantity, long unitPriceMinor) {
        long totalMinor() {
            try {
                return Math.multiplyExact(quantity, unitPriceMinor);
            } catch (ArithmeticException overflow) {
                throw new Rejection(422, "derivation.failed", "订单总价超出金额范围。",
                        Map.of("failedRuleRef", "rule.order-total"));
            }
        }
    }

    record Fulfillment(String id, Instant startedAt, Instant expiredAt, Confirmation result) {
        boolean includes(Instant instant) {
            return ActionWindow.includes(instant, startedAt, expiredAt);
        }

        String state(long orderedQuantity) {
            if (result != null && result.details() instanceof Delivery delivery
                    && delivery.deliveredQuantity() == orderedQuantity && includes(result.confirmedAt())) {
                return "completed";
            }
            // Only delivery has a completion transition in the published lifecycle.
            return "open";
        }

        Confirmation confirmation() {
            if (result == null) throw Rejection.missing();
            return result;
        }
    }

    record Confirmation(String id, Instant confirmedAt, Details details) {}
    sealed interface Details permits Delivery, Payment, Invoice {}
    record Delivery(String dispatchNoteId, long deliveredQuantity) implements Details {}
    record Payment(String paymentProofId, long paidMinor) implements Details {}
    record Invoice(String invoiceNumber, long invoicedMinor) implements Details {}

    Fulfillment request(Kind kind) {
        Fulfillment request = requests.get(kind);
        if (request == null) throw Rejection.missing();
        return request;
    }

    Fulfillment open(Kind kind, Instant now) {
        String blocked = requestBlock(kind, now);
        if (blocked != null) throw Rejection.conflict(blocked);
        return new Fulfillment(UUID.randomUUID().toString(), now, now.plus(kind.window), null);
    }

    boolean canOpen(Caller caller, Kind kind) {
        return kind.canRequest(caller) && requestBlock(kind, caller.now()) == null;
    }

    private String requestBlock(Kind kind, Instant now) {
        Fulfillment payment = requests.get(Kind.PAYMENT);
        Instant paidAt = payment == null || payment.result() == null ? null : payment.result().confirmedAt();
        return requestBlock(kind, now, signedAt, requests.containsKey(kind), paidAt);
    }

    static String requestBlock(Kind kind, Instant now, Instant signedAt, boolean requestExists, Instant paidAt) {
        if (requestExists) return "该申请已存在。";
        if (now.isBefore(signedAt)) return "合同尚未生效。";
        if (kind.requiresPayment() && (paidAt == null || now.isBefore(paidAt))) {
            return "请先完成本订单的货款支付。";
        }
        return null;
    }

    Fulfillment awaitingConfirmation(Kind kind, Instant now) {
        Fulfillment request = request(kind);
        if (request.result() != null) throw Rejection.conflict("该申请已有确认凭证。");
        if (!request.includes(now)) throw Rejection.conflict("当前时间不在申请有效期内。");
        return request;
    }
}
