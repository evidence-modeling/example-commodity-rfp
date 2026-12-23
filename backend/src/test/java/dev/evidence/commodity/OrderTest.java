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
    void overflowingPriceCannotTurnIntoACheapOrder() {
        Rejection failure = assertThrows(Rejection.class, () -> new Terms("wool", Long.MAX_VALUE, 2).totalMinor());
        assertEquals("deliberate-failure", failure.code);
        assertEquals("rule.order-total", failure.extensions.get("failedRuleRef"));
    }

    @Test
    void paymentReceiptUnlocksDeliveryAndInvoiceOnlyAfterItWasRecorded() {
        Instant paidAt = SIGNED.plusSeconds(90);
        Fulfillment bill = new Fulfillment("request", SIGNED, SIGNED.plus(Kind.PAYMENT.window),
                new Confirmation("receipt", paidAt, new Payment("proof", TERMS.totalMinor())));
        Order order = new Order("contract", SIGNED, TERMS, null, Map.of(Kind.PAYMENT, bill));
        assertThrows(Rejection.class, () -> order.open(Kind.INVOICE, SIGNED));
        assertThrows(Rejection.class, () -> order.open(Kind.DELIVERY, SIGNED));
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
