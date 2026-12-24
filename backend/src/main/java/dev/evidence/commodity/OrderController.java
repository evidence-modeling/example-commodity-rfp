package dev.evidence.commodity;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Locale;

import static dev.evidence.commodity.Hal.ORDERS;
import static dev.evidence.commodity.Order.*;

@RestController
@RequestMapping(produces = HalResponses.MEDIA_TYPE)
class OrderController {
    private static final String KIND = "{kind:payment|delivery|invoice}";
    private static final String REQUEST = ORDERS + "/{contractId}/" + KIND;
    private static final String CONFIRMATION = REQUEST + "/confirmation";
    private final OrderService service;
    private final HalResponses responses;

    OrderController(OrderService service, HalResponses responses) {
        this.service = service;
        this.responses = responses;
    }

    @GetMapping("/")
    ResponseEntity<?> root(Caller caller, @RequestHeader HttpHeaders headers) {
        return responses.read(headers, Hal.root(caller));
    }

    @GetMapping(ORDERS)
    ResponseEntity<?> list(Caller caller, @RequestHeader HttpHeaders headers,
                           @RequestParam(required = false) String cursor,
                           @RequestParam(name = "limit", required = false) String size) {
        Hal.Page page = Hal.Page.parse(ORDERS, cursor, size);
        return responses.read(headers, Hal.page(service.page(caller, page.cursor(), page.limit()), page));
    }

    @GetMapping(Hal.APP_ORDERS)
    ResponseEntity<?> search(Caller caller, @RequestHeader HttpHeaders headers,
                             @RequestParam(required = false) String sku,
                             @RequestParam(required = false) String cursor,
                             @RequestParam(name = "limit", required = false) String size) {
        return responses.read(headers, Hal.appOrders(service.search(caller, sku, cursor, size)));
    }

    @PostMapping(path = ORDERS, consumes = MediaType.APPLICATION_JSON_VALUE)
    ResponseEntity<?> sign(Caller caller, @RequestHeader(name = "Idempotency-Key", required = false) String key,
                           @RequestBody JsonNode body) {
        caller.requireTradingParty();
        Order order = service.sign(caller, key, Inputs.terms(body));
        return responses.created(Hal.contract(order.id()), Hal.signingReceipt(caller, order));
    }

    @GetMapping(ORDERS + "/{contractId}")
    ResponseEntity<?> order(Caller caller, @RequestHeader HttpHeaders headers, @PathVariable String contractId) {
        return responses.read(headers, Hal.order(caller, service.read(caller, contractId)));
    }

    @PostMapping(path = REQUEST, consumes = MediaType.APPLICATION_JSON_VALUE)
    ResponseEntity<?> open(Caller caller, @PathVariable String contractId, @PathVariable String kind,
                           @RequestBody JsonNode body) {
        Kind type = kind(kind);
        if (!type.canRequest(caller)) throw Rejection.forbidden();
        Inputs.only(body);
        Fulfillment request = service.open(caller, contractId, type);
        return responses.created(Hal.requestPath(type, request.id()),
                Hal.request(caller, contractId, type, request, "open"));
    }

    @PostMapping(path = CONFIRMATION, consumes = MediaType.APPLICATION_JSON_VALUE)
    ResponseEntity<?> confirm(Caller caller, @PathVariable String contractId, @PathVariable String kind,
                              @RequestBody JsonNode body) {
        Kind type = kind(kind);
        if (!type.canConfirm(caller)) throw Rejection.forbidden();
        OrderService.Recorded recorded = switch (type) {
            case PAYMENT -> service.pay(caller, contractId,
                    Inputs.only(body, "payment_proof_id").text("payment_proof_id"));
            case DELIVERY -> {
                Inputs input = Inputs.only(body, "delivered_quantity", "dispatch_note_id");
                yield service.deliver(caller, contractId, new Delivery(input.text("dispatch_note_id"),
                        input.positive("delivered_quantity")));
            }
            case INVOICE -> {
                Inputs.only(body);
                yield service.issue(caller, contractId);
            }
        };
        return responses.created(Hal.resultPath(type, recorded.result().id()),
                Hal.result(caller, recorded.order(), type, recorded.result()));
    }

    @GetMapping({REQUEST, "/" + KIND + "-requests/{requestId}"})
    ResponseEntity<?> request(Caller caller, @RequestHeader HttpHeaders headers, @PathVariable String kind,
                              @PathVariable(required = false) String contractId,
                              @PathVariable(required = false) String requestId) {
        Kind type = kind(kind);
        Order order = contractId != null ? service.read(caller, contractId)
                : service.readChild(caller, type, requestId, false);
        Fulfillment request = order.request(type);
        return responses.read(headers, Hal.request(caller, order.id(), type, request,
                request.state(order.terms().quantity())));
    }

    @GetMapping({CONFIRMATION, "/" + KIND + "-confirmations/{confirmationId}"})
    ResponseEntity<?> result(Caller caller, @RequestHeader HttpHeaders headers, @PathVariable String kind,
                             @PathVariable(required = false) String contractId,
                             @PathVariable(required = false) String confirmationId) {
        Kind type = kind(kind);
        Order order = contractId != null ? service.read(caller, contractId)
                : service.readChild(caller, type, confirmationId, true);
        return responses.read(headers, Hal.result(caller, order, type, order.request(type).confirmation()));
    }

    private static Kind kind(String slug) {
        return Kind.valueOf(slug.toUpperCase(Locale.ROOT));
    }
}
