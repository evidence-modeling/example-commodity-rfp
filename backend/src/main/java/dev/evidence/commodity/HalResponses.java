package dev.evidence.commodity;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.io.UncheckedIOException;
import java.net.URI;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.List;
import java.util.Map;

@Component
class HalResponses {
    static final String MEDIA_TYPE = "application/hal+json";
    private static final MediaType HAL = MediaType.parseMediaType(MEDIA_TYPE);
    private final ObjectMapper mapper;

    HalResponses(ObjectMapper mapper) {
        this.mapper = mapper;
    }

    ResponseEntity<?> created(String location, Map<String, ?> body) {
        return ResponseEntity.created(URI.create(location)).contentType(HAL).body(body);
    }

    ResponseEntity<?> read(HttpHeaders headers, Map<String, ?> body) {
        byte[] representation;
        try {
            representation = mapper.writeValueAsBytes(body);
        } catch (JsonProcessingException failure) {
            throw new UncheckedIOException(failure);
        }
        String etag = etag(representation);
        List<String> match;
        List<String> none;
        try {
            match = headers.getIfMatch();
            none = headers.getIfNoneMatch();
        } catch (IllegalArgumentException invalid) {
            throw Rejection.malformed("条件请求的 ETag 格式无效。");
        }
        if (!match.isEmpty() && !match.contains("*") && !match.contains(etag)) {
            throw new Rejection(412, "request.preconditionFailed", "资源与指定的 ETag 不匹配。");
        }
        boolean cached = none.contains("*") || none.contains(etag) || none.contains("W/" + etag);
        ResponseEntity.BodyBuilder response = ResponseEntity.status(cached ? 304 : 200).eTag(etag)
                .header(HttpHeaders.CACHE_CONTROL, "private, no-cache").varyBy(HttpHeaders.ACCEPT);
        return cached ? response.build() : response.contentType(HAL).body(representation);
    }

    private static String etag(byte[] bytes) {
        try {
            return '"' + HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(bytes)) + '"';
        } catch (NoSuchAlgorithmException unavailable) {
            throw new IllegalStateException(unavailable);
        }
    }
}
