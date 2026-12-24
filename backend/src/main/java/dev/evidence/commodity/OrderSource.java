package dev.evidence.commodity;

import java.util.regex.Pattern;

/** The explicitly requested source of an order collection page. */
enum OrderSource {
    ALL("all"), DIRECT("direct"), QUOTATION("quotation");

    private static final Pattern ORDER_ID = Pattern.compile("[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}");
    private final String value;

    OrderSource(String value) {
        this.value = value;
    }

    static OrderSource parse(String value) {
        return switch (value) {
            case "all" -> ALL;
            case "direct" -> DIRECT;
            case "quotation" -> QUOTATION;
            default -> throw Rejection.malformed("source 必须是 all、direct 或 quotation。");
        };
    }

    String query() {
        return "source=" + value;
    }

    String cursor(String id) {
        return value + "." + id;
    }

    String anchor(String cursor) {
        if (cursor == null) return null;
        String prefix = value + ".";
        if (cursor.startsWith(prefix)) {
            String id = cursor.substring(prefix.length());
            if (ORDER_ID.matcher(id).matches()) return id;
        }
        throw Rejection.malformed("分页游标无效或与签约来源不匹配。");
    }
}
