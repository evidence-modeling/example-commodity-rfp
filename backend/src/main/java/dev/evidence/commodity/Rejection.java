package dev.evidence.commodity;

import java.util.Map;

final class Rejection extends RuntimeException {
    final int status;
    final String code;
    final Map<String, ?> extensions;

    Rejection(int status, String code, String message) {
        this(status, code, message, Map.of());
    }

    Rejection(int status, String code, String message, Map<String, ?> extensions) {
        super(message);
        this.status = status;
        this.code = code;
        this.extensions = extensions;
    }

    static Rejection missing() {
        return new Rejection(404, "resource.missing", "找不到该凭证。");
    }

    static Rejection conflict(String reason) {
        return new Rejection(409, "state.conflict", reason);
    }

    static Rejection malformed(String reason) {
        return new Rejection(400, "request.malformed", reason);
    }

    static Rejection forbidden() {
        return new Rejection(403, "role.forbidden", "当前角色无权执行此操作。");
    }
}
