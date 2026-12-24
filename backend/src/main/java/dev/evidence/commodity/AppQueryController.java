package dev.evidence.commodity;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping(produces = HalResponses.MEDIA_TYPE)
class AppQueryController {
    private static final String WORKSPACE = "/app/workspace";
    private final WorkspaceQuery workspace;
    private final OrderService orders;
    private final HalResponses responses;

    AppQueryController(WorkspaceQuery workspace, OrderService orders, HalResponses responses) {
        this.workspace = workspace;
        this.orders = orders;
        this.responses = responses;
    }

    @GetMapping(WORKSPACE)
    ResponseEntity<?> workspace(Caller caller, @RequestHeader HttpHeaders headers,
                                @RequestParam(required = false) String filter) {
        var page = workspace.read(caller, filter);
        String self = filter == null ? WORKSPACE : WORKSPACE + "?filter=quoted";
        return responses.read(headers, Map.of("_links", Hal.links(self), "total", page.total(),
                "items", page.items().stream().map(AppQueryController::item).toList()));
    }

    @GetMapping(Hal.APP_ORDERS + "/{id}/source")
    ResponseEntity<?> orderSource(Caller caller, @RequestHeader HttpHeaders headers, @PathVariable String id) {
        String quotationId = orders.sourceQuotationId(caller, id);
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("_links", Hal.links(Hal.APP_ORDERS + "/" + id + "/source"));
        body.put("source", quotationId == null ? "direct" : "quotation");
        if (quotationId != null) body.put("quotationId", quotationId);
        return responses.read(headers, body);
    }

    @GetMapping(Hal.APP_ORDERS + "/{id}/fulfillment")
    ResponseEntity<?> fulfillment(Caller caller, @RequestHeader HttpHeaders headers, @PathVariable String id) {
        var stages = orders.fulfillmentStages(caller, id);
        return responses.read(headers, Map.of("_links", Hal.links(Hal.APP_ORDERS + "/" + id + "/fulfillment"), "stages", stages));
    }

    private static Map<String, Object> item(WorkspaceQuery.Item item) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("id", item.id());
        body.put("sku", item.sku());
        body.put("rel", item.rel());
        body.put("href", item.href());
        body.put("at", item.at().toString());
        body.put("deadline", item.deadline() == null ? null : item.deadline().toString());
        return body;
    }
}
