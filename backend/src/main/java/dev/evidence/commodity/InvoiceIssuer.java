package dev.evidence.commodity;

import org.springframework.stereotype.Component;

import java.util.Map;

@Component
class InvoiceIssuer {
    private final FailureFile failures;

    InvoiceIssuer(FailureFile failures) {
        this.failures = failures;
    }

    Order.Invoice issue(String requestId, Order.Payment payment) {
        String code = failures.code();
        if (!code.isEmpty() && !code.equals("QUOTE_EXPIRED")) throw rejected(code);
        // The request identifier is the stable invoice number for this local issuer.
        return new Order.Invoice(requestId, payment.paidMinor());
    }

    private Rejection rejected(String code) {
        int status = switch (code) {
            case "ISSUANCE_REJECTED" -> 422;
            case "TAX_SERVICE_UNAVAILABLE" -> 503;
            case "UPSTREAM_BAD_GATEWAY" -> 502;
            default -> throw new IllegalStateException("Unknown invoice failure code");
        };
        return new Rejection(status, "capability.rejected", "开票服务未能开具发票。",
                Map.of("capabilityRef", Map.of("roleRef", Caller.TAX_SERVICE,
                        "operation", "issue_electronic_invoice", "errorCode", code, "retryable", status >= 500)));
    }
}
