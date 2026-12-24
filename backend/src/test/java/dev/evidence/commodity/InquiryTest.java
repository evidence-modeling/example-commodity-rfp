package dev.evidence.commodity;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Map;

import static dev.evidence.commodity.Inquiry.*;
import static org.junit.jupiter.api.Assertions.*;

class InquiryTest {
    private static final Instant START = Instant.parse("2026-08-02T07:10:00Z");
    private static final Request REQUEST = new Request("cotton-01", "variant-9", 4);
    private static final Caller BUYER = new Caller("store", Caller.INQUIRER, START);
    private static final Caller SELLER = new Caller("store", Caller.QUOTER, START);
    private static final Order.Terms TERMS = new Order.Terms("cotton-01", 4, 1250);

    private static Inquiry quoted(String contractId) {
        var quote = new Quotation("offer", START, START.plus(Duration.ofHours(48)), 1250, contractId);
        return new Inquiry("rfp", REQUEST, START, START.plus(Duration.ofHours(72)), quote);
    }

    @Test
    void inquiryDeadlineIsInclusiveButSigningStopsAtQuoteExpiry() {
        Inquiry inquiry = Inquiry.open(REQUEST, START);
        Instant deadline = START.plus(Duration.ofHours(72));
        assertTrue(inquiry.acceptsQuoteAt(deadline));
        Rejection expired = assertThrows(Rejection.class, () -> inquiry.requireOpen(deadline.plusSeconds(1)));
        assertEquals(409, expired.status);
        assertEquals("guard.rejected", expired.code);
        assertEquals("rule.quotation-window", expired.extensions.get("failedRuleRef"));
        assertFalse(inquiry.acceptsQuoteAt(START.minusSeconds(1)));
        Quotation quote = Quotation.issue(1250, deadline);
        Instant expiry = deadline.plus(Duration.ofHours(24));
        assertEquals(expiry, quote.expiredAt());
        assertTrue(quote.acceptsSignatureAt(expiry.minusNanos(1000)));
        assertFalse(quote.acceptsSignatureAt(expiry));
        assertFalse(quote.acceptsSignatureAt(expiry.plusSeconds(1)));
        assertFalse(quote.acceptsSignatureAt(START));
    }

    @Test
    void mismatchedTermsAndDuplicateSignaturesAreRejected() {
        Inquiry inquiry = quoted(null);
        for (Order.Terms modified : List.of(new Order.Terms("other", 4, 1250), new Order.Terms("cotton-01", 3, 1250))) {
            Rejection failure = assertThrows(Rejection.class, () -> inquiry.requireMatchingTerms(START, modified));
            assertEquals(409, failure.status);
            assertEquals("guard.rejected", failure.code);
            assertFalse(failure.extensions.containsKey("failedRuleRef"));
        }
        Rejection wrongPrice = assertThrows(Rejection.class,
                () -> inquiry.requireMatchingTerms(START, new Order.Terms("cotton-01", 4, 1)));
        Rejection expired = assertThrows(Rejection.class,
                () -> inquiry.requireMatchingTerms(START.plus(Duration.ofHours(49)), TERMS));
        for (Rejection failure : List.of(wrongPrice, expired)) {
            assertEquals(409, failure.status);
            assertEquals("guard.rejected", failure.code);
            assertEquals("rule.quoted-price", failure.extensions.get("failedRuleRef"));
        }
        assertEquals(409, assertThrows(Rejection.class, () -> quoted("order").requireMatchingTerms(START, TERMS)).status);
        assertEquals(409, assertThrows(Rejection.class, () -> inquiry.requireOpen(START)).status);
        assertEquals(404, assertThrows(Rejection.class, () -> InquiryHal.contractReference(inquiry)).status);
        assertEquals("rule.quoted-total", assertThrows(Rejection.class,
                () -> inquiry.quotation().totalMinor(Long.MAX_VALUE)).extensions.get("failedRuleRef"));
    }

    @Test
    void negotiationLinksFollowRoleAndSignedStateWithoutLeakingDetailIntoLists() {
        Inquiry opened = Inquiry.open(REQUEST, START);
        assertFalse(links(InquiryHal.inquiry(BUYER, opened, false)).containsKey("ev:propose-quotation"));
        assertTrue(links(InquiryHal.inquiry(SELLER, opened, false)).containsKey("ev:propose-quotation"));
        Inquiry quoted = quoted(null);
        assertEquals("variant-9", InquiryHal.inquiry(BUYER, quoted, false).get("sku_id"));
        assertFalse(InquiryHal.inquiry(BUYER, quoted, true).containsKey("sku_id"));
        assertEquals(List.of(Map.of("href", "/inquiries/rfp/quotation")),
                links(InquiryHal.inquiry(SELLER, quoted, false)).get("ev:proposals"));
        assertTrue(links(InquiryHal.quotation(BUYER, quoted)).containsKey("ev:sign-commodity-order"));
        assertFalse(links(InquiryHal.quotation(SELLER, quoted)).containsKey("ev:sign-commodity-order"));
        Inquiry signed = quoted("order");
        var links = links(InquiryHal.quotation(BUYER, signed));
        assertFalse(links.containsKey("ev:sign-commodity-order"));
        assertEquals(List.of(Map.of("href", "/inquiries/rfp/quotation/commodity-orders")), links.get("ev:contracts"));
        var ref = InquiryHal.contractReference(signed);
        assertEquals(Map.of("href", "/commodity-orders/order"), links(ref).get("self"));
        assertEquals(java.util.Set.of("id", "_links"), ref.keySet());
    }

    @Test
    void pricingFailureAppliesOnlyToPriceCalculation(@TempDir Path directory) throws IOException {
        Path file = directory.resolve("failure");
        FailureFile failures = new FailureFile(file.toString());
        PriceCalculator prices = new PriceCalculator(failures);
        Files.writeString(file, "QUOTE_EXPIRED\n");
        Rejection failure = assertThrows(Rejection.class, () -> prices.price("cotton-01"));
        assertEquals(409, failure.status);
        assertEquals("capability.rejected", failure.code);
        assertEquals(false, ((Map<?, ?>) failure.extensions.get("capabilityRef")).get("retryable"));
        assertEquals(5000, new InvoiceIssuer(failures).issue("ticket", new Order.Payment("p", 5000)).invoicedMinor());
        Files.writeString(file, "TAX_SERVICE_UNAVAILABLE\n");
        assertEquals(5000, Quotation.issue(prices.price("cotton-01"), START).totalMinor(4));
        assertEquals(409, assertThrows(Rejection.class, () -> prices.price("unlisted")).status);
    }

    private static Map<?, ?> links(Map<String, ?> representation) {
        return (Map<?, ?>) representation.get("_links");
    }
}
