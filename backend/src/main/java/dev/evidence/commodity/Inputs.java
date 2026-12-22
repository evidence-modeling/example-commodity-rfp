package dev.evidence.commodity;

import com.fasterxml.jackson.databind.JsonNode;

import java.util.List;
import java.util.Map;

record Inputs(JsonNode body) {
    static Inputs only(JsonNode body, String... fields) {
        if (!body.isObject()) throw Rejection.malformed("请求体必须是 JSON 对象。");
        List<String> allowed = List.of(fields);
        body.fieldNames().forEachRemaining(name -> {
            if (!allowed.contains(name)) throw fieldError(name, "input.forbiddenField", "不能提交该字段。");
        });
        return new Inputs(body);
    }

    static Order.Terms terms(JsonNode body) {
        Inputs input = only(body, "sku", "quantity", "unit_price_minor");
        return new Order.Terms(input.text("sku"), input.positive("quantity"), input.positive("unit_price_minor"));
    }

    String text(String name) {
        JsonNode value = body.path(name);
        if (!value.isTextual() || value.textValue().isBlank()) {
            throw fieldError(name, "input.invalid", "请输入非空字符串。");
        }
        return value.textValue();
    }

    long positive(String name) {
        JsonNode value = body.path(name);
        if (!value.isIntegralNumber() || !value.canConvertToLong() || value.longValue() < 1) {
            throw fieldError(name, "input.invalid", "请输入正整数。");
        }
        return value.longValue();
    }

    private static Rejection fieldError(String name, String code, String detail) {
        String pointer = "/" + name.replace("~", "~0").replace("/", "~1");
        return new Rejection(422, code, detail, Map.of("errors", List.of(
                Map.of("pointer", pointer, "code", code, "detail", detail))));
    }
}
