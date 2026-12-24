package dev.evidence.commodity;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.Map;

import static dev.evidence.commodity.Order.*;
import static org.junit.jupiter.api.Assertions.*;

class OrderTest {
    private static final Instant SIGNED = Instant.parse("2026-01-01T00:00:00Z");
    private static final Terms TERMS = new Terms("wool", 7, 19);

    @Test
    void orderSearchCursorPreservesMicrosecondsAndRejectsEveryChangedScope() {
        var buyer = new Caller("tenant-1", Caller.BUYER, SIGNED);
        Instant signedAt = SIGNED.plusNanos(123_456_000);
        var order = new Order("contract", signedAt, TERMS, null, Map.of());
        var cursors = new OrderSearchCursor();
        String cursor = cursors.encode(buyer, "wool", 1, order);

        assertEquals(new OrderSearchCursor.Position(signedAt, order.id()),
                cursors.decode(new Caller(buyer.tenant(), buyer.role(), SIGNED.plusSeconds(1)), "wool", 1, cursor));
        Rejection malformed = assertThrows(Rejection.class, () -> cursors.decode(buyer, "wool", 1, "not-a-cursor"));
        var rejected = java.util.List.of(
                assertThrows(Rejection.class, () -> cursors.decode(buyer, "wool", 1, cursor + "A")),
                assertThrows(Rejection.class, () -> cursors.decode(new Caller("tenant-2", buyer.role(), SIGNED), "wool", 1, cursor)),
                assertThrows(Rejection.class, () -> cursors.decode(new Caller(buyer.tenant(), Caller.SUPPLIER, SIGNED), "wool", 1, cursor)),
                assertThrows(Rejection.class, () -> cursors.decode(buyer, "Wool", 1, cursor)),
                assertThrows(Rejection.class, () -> cursors.decode(buyer, "wool", 2, cursor)));
        assertEquals(400, malformed.status);
        for (Rejection failure : rejected) {
            assertEquals(malformed.status, failure.status);
            assertEquals(malformed.code, failure.code);
            assertEquals(malformed.getMessage(), failure.getMessage());
        }
    }

    @Test
    void overflowingPriceCannotTurnIntoACheapOrder() {
        Rejection failure = assertThrows(Rejection.class, () -> new Terms("wool", Long.MAX_VALUE, 2).totalMinor());
        assertEquals("derivation.failed", failure.code);
        assertEquals("rule.order-total", failure.extensions.get("failedRuleRef"));
    }

    @Test
    void paymentReceiptUnlocksDeliveryAndInvoiceOnlyAfterItWasRecorded() {
        Instant paidAt = SIGNED.plusSeconds(90);
        var unpaid = new Fulfillment("request", SIGNED, SIGNED.plus(Kind.PAYMENT.window), null);
        var paid = new Fulfillment(unpaid.id(), unpaid.startedAt(), unpaid.expiredAt(),
                new Confirmation("receipt", paidAt, new Payment("proof", TERMS.totalMinor())));
        var awaitingPayment = new Order("contract", SIGNED, TERMS, null, Map.of(Kind.PAYMENT, unpaid));
        var order = new Order("contract", SIGNED, TERMS, null, Map.of(Kind.PAYMENT, paid));
        for (Kind kind : new Kind[]{Kind.INVOICE, Kind.DELIVERY}) {
            var buyer = new Caller("tenant", Caller.BUYER, paidAt);
            assertFalse(awaitingPayment.canOpen(buyer, kind));
            assertEquals(409, assertThrows(Rejection.class, () -> awaitingPayment.open(kind, paidAt)).status);
            assertFalse(order.canOpen(new Caller("tenant", Caller.BUYER, paidAt.minusNanos(1)), kind));
            assertFalse(order.canOpen(new Caller("tenant", Caller.SUPPLIER, paidAt), kind));
            assertTrue(order.canOpen(buyer, kind));
        }
        assertThrows(Rejection.class, () -> order.open(Kind.PAYMENT, paidAt));
        assertEquals(paidAt.plusSeconds(48 * 3600), order.open(Kind.INVOICE, paidAt).expiredAt());
        assertEquals(paidAt.plusSeconds(72 * 3600), order.open(Kind.DELIVERY, paidAt).expiredAt());
    }

    @Test
    void exactQuantityAtDeadlineCompletesDeliveryButPartialAndLateDeliveriesDoNot() {
        Instant end = SIGNED.plus(Kind.DELIVERY.window);
        Fulfillment request = new Fulfillment("ship", SIGNED, end, null);
        Order order = new Order("contract", SIGNED, TERMS, null, Map.of(Kind.DELIVERY, request));
        assertEquals(request, order.awaitingConfirmation(Kind.DELIVERY, end));
        assertThrows(Rejection.class, () -> order.awaitingConfirmation(Kind.DELIVERY, end.plusNanos(1)));
        Fulfillment recorded = new Fulfillment("ship", SIGNED, end,
                new Confirmation("receipt", end, new Delivery("note", 7)));
        assertEquals("completed", recorded.state(7));
        assertEquals("open", recorded.state(8));
        var partiallyDelivered = new Order("contract", SIGNED, new Terms("wool", 8, 19), null,
                Map.of(Kind.DELIVERY, recorded));
        Rejection duplicate = assertThrows(Rejection.class,
                () -> partiallyDelivered.awaitingConfirmation(Kind.DELIVERY, end));
        assertEquals(409, duplicate.status);
    }

    @Test
    void invoiceFailuresAreLocalAndRetryUsesTheRecordedAmount(@TempDir Path directory) throws IOException {
        Path file = directory.resolve("failure");
        InvoiceIssuer issuer = new InvoiceIssuer(new FailureFile(file.toString()));
        Payment payment = new Payment("proof", 414);
        Files.writeString(file, "TAX_SERVICE_UNAVAILABLE\n");
        Rejection error = assertThrows(Rejection.class, () -> issuer.issue("bill", payment));
        assertEquals(503, error.status);
        assertEquals(true, ((Map<?, ?>) error.extensions.get("capabilityRef")).get("retryable"));
        Files.writeString(file, "\n");
        assertEquals(new Invoice("bill", 414), issuer.issue("bill", payment));
    }
}
