package dev.evidence.commodity;

import java.time.Instant;

record Caller(String tenant, String role, Instant now) {
    static final String BUYER = "7e478f09-9208-5ddf-92c7-d48551a25827";
    static final String SUPPLIER = "156330a3-78e1-56eb-a7d0-f5a95e2247e2";
    static final String TAX_SERVICE = "942e3e12-91ff-5c99-8a5d-9e7ca9e33d77";

    static final String INQUIRER = "afcb98fa-15d1-5ab4-9b33-78b41085755d";
    static final String QUOTER = "bcf7ec24-960e-5c7d-b93e-c00e2744e37b";

    boolean negotiatingParty() {
        return INQUIRER.equals(role) || QUOTER.equals(role);
    }

    void requireNegotiatingParty() {
        if (!negotiatingParty()) throw Rejection.forbidden();
    }

    boolean tradingParty() {
        return BUYER.equals(role) || SUPPLIER.equals(role);
    }

    void requireTradingParty() {
        if (!tradingParty()) throw Rejection.forbidden();
    }
}
