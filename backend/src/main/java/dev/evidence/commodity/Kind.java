package dev.evidence.commodity;

import java.time.Duration;
import java.util.Locale;

import static dev.evidence.commodity.Caller.*;

enum Kind {
    PAYMENT(24, SUPPLIER, BUYER),
    DELIVERY(72, BUYER, SUPPLIER),
    INVOICE(48, BUYER, SUPPLIER);

    final Duration window;
    private final String requester;
    private final String responder;

    Kind(int hours, String requester, String responder) {
        this.window = Duration.ofHours(hours);
        this.requester = requester;
        this.responder = responder;
    }

    String slug() {
        return name().toLowerCase(Locale.ROOT);
    }

    boolean requiresPayment() {
        return this != PAYMENT;
    }

    boolean canRequest(Caller caller) {
        return requester.equals(caller.role());
    }

    boolean canConfirm(Caller caller) {
        return responder.equals(caller.role()) || (this == INVOICE && TAX_SERVICE.equals(caller.role()));
    }
}
