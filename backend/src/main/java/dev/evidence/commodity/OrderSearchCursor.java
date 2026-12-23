package dev.evidence.commodity;

import javax.crypto.KeyGenerator;
import javax.crypto.Mac;
import javax.crypto.SecretKey;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.Base64;

import static java.nio.charset.StandardCharsets.UTF_8;

final class OrderSearchCursor {
    private static final String ALGORITHM = "HmacSHA256";
    private static final Base64.Encoder ENCODER = Base64.getUrlEncoder().withoutPadding();
    private static final Base64.Decoder DECODER = Base64.getUrlDecoder();

    // Page links belong to this application instance, not the published order contract.
    private final SecretKey key;

    OrderSearchCursor() {
        try {
            key = KeyGenerator.getInstance(ALGORITHM).generateKey();
        } catch (GeneralSecurityException unavailable) {
            throw new IllegalStateException(unavailable);
        }
    }

    record Position(Instant signedAt, String id) {}

    String encode(Caller caller, String sku, int limit, Order last) {
        String encoded = ENCODER.encodeToString((last.signedAt() + "\n" + last.id()).getBytes(UTF_8));
        return encoded + "." + new String(signature(caller, sku, limit, encoded), UTF_8);
    }

    Position decode(Caller caller, String sku, int limit, String cursor) {
        // A DATETIME(6), a utf8mb4 CHAR(36) and the signature fit inside this bound.
        int separator = cursor.indexOf('.');
        if (separator < 1 || cursor.length() > 300) throw invalidCursor();
        String encoded = cursor.substring(0, separator);
        byte[] payload;
        try {
            payload = DECODER.decode(encoded);
        } catch (IllegalArgumentException invalid) {
            throw invalidCursor();
        }
        if (!MessageDigest.isEqual(signature(caller, sku, limit, encoded), cursor.substring(separator + 1).getBytes(UTF_8))) {
            throw invalidCursor();
        }
        String position = new String(payload, UTF_8);
        int newline = position.indexOf('\n');
        return new Position(Instant.parse(position.substring(0, newline)), position.substring(newline + 1));
    }

    private byte[] signature(Caller caller, String sku, int limit, String encoded) {
        try {
            Mac mac = Mac.getInstance(ALGORITHM);
            mac.init(key);
            // The trusted identity, limit and URL-safe boundary cannot contain NUL; the SKU comes last.
            mac.update((caller.tenant() + '\0' + caller.role() + '\0' + limit + '\0' + encoded + '\0').getBytes(UTF_8));
            return ENCODER.encode(mac.doFinal(sku.getBytes(UTF_8)));
        } catch (GeneralSecurityException unavailable) {
            throw new IllegalStateException(unavailable);
        }
    }

    private static Rejection invalidCursor() {
        return Rejection.malformed("分页游标无效。");
    }
}
