CREATE TABLE IF NOT EXISTS commodity_orders (
    sequence_no BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    tenant VARCHAR(191) NOT NULL,
    id CHAR(36) NOT NULL,
    signer CHAR(36) NOT NULL,
    idempotency_digest BINARY(32) NOT NULL,
    signed_at DATETIME(6) NOT NULL,
    sku LONGTEXT NOT NULL,
    quantity BIGINT NOT NULL,
    unit_price_minor BIGINT NOT NULL,
    UNIQUE KEY order_identity (tenant, id),
    UNIQUE KEY signing_command (tenant, signer, idempotency_digest),
    KEY newest_orders (tenant, sequence_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE IF NOT EXISTS fulfillment_requests (
    tenant VARCHAR(191) NOT NULL,
    contract_id CHAR(36) NOT NULL,
    kind ENUM('PAYMENT', 'DELIVERY', 'INVOICE') NOT NULL,
    request_id CHAR(36) NOT NULL,
    started_at DATETIME(6) NOT NULL,
    expired_at DATETIME(6) NOT NULL,
    confirmation_id CHAR(36),
    confirmed_at DATETIME(6),
    payment_proof_id LONGTEXT,
    paid_minor BIGINT,
    dispatch_note_id LONGTEXT,
    delivered_quantity BIGINT,
    invoice_number CHAR(36),
    invoiced_minor BIGINT,
    PRIMARY KEY (tenant, contract_id, kind),
    UNIQUE KEY request_identity (tenant, request_id),
    UNIQUE KEY confirmation_identity (tenant, confirmation_id),
    FOREIGN KEY (tenant, contract_id) REFERENCES commodity_orders (tenant, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
