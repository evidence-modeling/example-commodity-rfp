package dev.evidence.commodity;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class RepresentationTest {
    private final ObjectMapper mapper = new ObjectMapper();
    private final HalResponses responses = new HalResponses(mapper);

    @Test
    void validatorsReflectCallerActionsAndUseStrongComparisonForIfMatch() {
        Instant now = Instant.EPOCH;
        Order order = new Order("order", now, new Order.Terms("oats", 1, 99), null, Map.of());
        var buyer = Hal.order(new Caller("tenant", Caller.BUYER, now), order);
        var supplier = Hal.order(new Caller("tenant", Caller.SUPPLIER, now), order);
        HttpHeaders headers = new HttpHeaders();
        String etag = responses.read(headers, buyer).getHeaders().getETag();
        headers.setIfNoneMatch("W/" + etag);
        var cached = responses.read(headers, buyer);
        assertEquals(HttpStatus.NOT_MODIFIED, cached.getStatusCode());
        assertNull(cached.getBody());
        assertEquals(HttpStatus.OK, responses.read(headers, supplier).getStatusCode());
        headers.setIfMatch("W/" + etag);
        assertEquals(412, assertThrows(Rejection.class, () -> responses.read(headers, buyer)).status);
    }

    @Test
    void fieldErrorsEscapePointersAndDoNotCoerceNumbers() {
        var forged = mapper.createObjectNode().put("amount~/total", 99);
        Rejection error = assertThrows(Rejection.class, () -> Inputs.terms(forged));
        var errors = (List<?>) error.extensions.get("errors");
        assertEquals("/amount~0~1total", ((Map<?, ?>) errors.get(0)).get("pointer"));
        var textQuantity = mapper.createObjectNode().put("sku", "rice").put("quantity", "5").put("unit_price_minor", 10);
        assertEquals("input.invalid", assertThrows(Rejection.class, () -> Inputs.terms(textQuantity)).code);
        assertThrows(Rejection.class, () -> Inputs.terms(textQuantity.put("quantity", 0)));
        assertThrows(Rejection.class, () -> Inputs.terms(textQuantity.put("quantity", 1).put("unit_price_minor", -1)));
    }
}
