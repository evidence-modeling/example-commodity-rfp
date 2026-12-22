package dev.evidence.commodity;

import org.springframework.stereotype.Component;

import java.util.Map;

@Component
class PriceCalculator {
    private static final Map<String, Long> CATALOG = Map.of("cotton-01", 1250L);
    private final FailureFile failures;

    PriceCalculator(FailureFile failures) {
        this.failures = failures;
    }

    long price(String sku) {
        Long price = CATALOG.get(sku);
        if (price == null || failures.code().equals("QUOTE_EXPIRED")) {
            throw new Rejection(409, "capability.rejected", "该商品没有可用的有效报价。",
                    Map.of("capabilityRef", Map.of("roleRef", "01627e19-0787-5fac-bfa8-13a251d8c045",
                            "operation", "calculate_quote_price", "errorCode", "QUOTE_EXPIRED", "retryable", false)));
        }
        return price;
    }
}
