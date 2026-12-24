package dev.evidence.commodity;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import static dev.evidence.commodity.InquiryHal.*;

@RestController
@RequestMapping(produces = HalResponses.MEDIA_TYPE)
class InquiryController {
    private static final String INQUIRY = INQUIRIES + "/{inquiryId}";
    private static final String QUOTATION = INQUIRY + "/quotation";
    private static final String CONTRACT = QUOTATION + "/commodity-orders";
    private final InquiryService service;
    private final HalResponses responses;

    InquiryController(InquiryService service, HalResponses responses) {
        this.service = service;
        this.responses = responses;
    }

    @GetMapping(INQUIRIES)
    ResponseEntity<?> list(Caller caller, @RequestHeader HttpHeaders headers,
                           @RequestParam(required = false) String cursor,
                           @RequestParam(name = "limit", required = false) String size) {
        Hal.Page page = Hal.Page.parse(INQUIRIES, cursor, size);
        return responses.read(headers, page.render(COLLECTION, service.page(caller, page.cursor(), page.limit()),
                Inquiry::id, row -> inquiry(caller, row, true)));
    }

    @PostMapping(path = INQUIRIES, consumes = MediaType.APPLICATION_JSON_VALUE)
    ResponseEntity<?> open(Caller caller, @RequestHeader(name = "Idempotency-Key", required = false) String key,
                           @RequestBody JsonNode body) {
        if (!Caller.INQUIRER.equals(caller.role())) throw Rejection.forbidden();
        Inputs input = Inputs.only(body, "sku", "quantity", "sku_id");
        Inquiry.Request request = new Inquiry.Request(input.text("sku"),
                body.has("sku_id") ? input.text("sku_id") : null, input.positive("quantity"));
        Inquiry opened = service.open(caller, key, request);
        return responses.created(inquiryPath(opened.id()), inquiry(caller, opened, false));
    }

    @GetMapping(INQUIRY)
    ResponseEntity<?> read(Caller caller, @RequestHeader HttpHeaders headers, @PathVariable String inquiryId) {
        return responses.read(headers, inquiry(caller, service.read(caller, inquiryId), false));
    }

    @PostMapping(path = QUOTATION, consumes = MediaType.APPLICATION_JSON_VALUE)
    ResponseEntity<?> quote(Caller caller, @PathVariable String inquiryId, @RequestBody JsonNode body) {
        if (!Caller.QUOTER.equals(caller.role())) throw Rejection.forbidden();
        Inputs.only(body);
        Inquiry quoted = service.quote(caller, inquiryId);
        return responses.created(quotationPath(quoted.quotation().id()), quotation(caller, quoted));
    }

    @GetMapping({QUOTATION, "/quotations/{quotationId}"})
    ResponseEntity<?> readQuotation(Caller caller, @RequestHeader HttpHeaders headers,
                                    @PathVariable(required = false) String inquiryId,
                                    @PathVariable(required = false) String quotationId) {
        Inquiry quoted = inquiryId != null ? service.read(caller, inquiryId) : service.byQuotation(caller, quotationId);
        return responses.read(headers, quotation(caller, quoted));
    }

    @PostMapping(path = CONTRACT, consumes = MediaType.APPLICATION_JSON_VALUE)
    ResponseEntity<?> sign(Caller caller, @PathVariable String inquiryId, @RequestBody JsonNode body) {
        if (!Caller.INQUIRER.equals(caller.role())) throw Rejection.forbidden();
        Order order = service.sign(caller, inquiryId, Inputs.terms(body));
        return responses.created(Hal.contract(order.id()), Hal.signingReceipt(caller, order));
    }

    @GetMapping(CONTRACT)
    ResponseEntity<?> readContract(Caller caller, @RequestHeader HttpHeaders headers, @PathVariable String inquiryId) {
        return responses.read(headers, contractReference(service.read(caller, inquiryId)));
    }
}
