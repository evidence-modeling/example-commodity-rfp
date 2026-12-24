package dev.evidence.commodity;

import java.util.regex.Pattern;

enum OrderSource {
    LEGACY(null), ALL("all"), DIRECT("direct"), QUOTATION("quotation");

    private static final Pattern ORDER_ID = Pattern.compile("[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}");
    private final String parameter;

    OrderSource(String parameter) {
        this.parameter = parameter;
    }

    static OrderSource parse(String query) {
        if (query == null) return LEGACY;
        for (OrderSource source : values()) {
            if (query.equals(source.parameter)) return source;
        }
        throw Rejection.malformed("source 必须是 all、direct 或 quotation。");
    }

    String collection(String path) {
        return parameter == null ? path : path + "?source=" + parameter;
    }

    String cursor(String orderId) {
        return parameter == null ? orderId : parameter + ":" + orderId;
    }

    String anchor(String cursor) {
        if (parameter == null || cursor == null) return cursor;
        int separator = parameter.length();
        if (cursor.length() != separator + 1 + 36 || cursor.charAt(separator) != ':'
                || !cursor.startsWith(parameter)) {
            throw Rejection.malformed("分页游标不适用于当前签约来源。");
        }
        String orderId = cursor.substring(separator + 1);
        if (!ORDER_ID.matcher(orderId).matches()) throw Rejection.malformed("分页游标无效。");
        return orderId;
    }
}
