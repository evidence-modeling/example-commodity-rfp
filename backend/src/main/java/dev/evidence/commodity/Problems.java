package dev.evidence.commodity;

import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.*;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.HttpMediaTypeNotAcceptableException;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.io.UncheckedIOException;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;

@RestControllerAdvice
class Problems {
    private static final Logger log = LoggerFactory.getLogger(Problems.class);

    @ExceptionHandler(Rejection.class)
    ResponseEntity<?> problem(Rejection failure, HttpServletRequest request) {
        return report(failure, request, new HttpHeaders());
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    ResponseEntity<?> method(HttpRequestMethodNotSupportedException failure, HttpServletRequest request) {
        HttpHeaders headers = new HttpHeaders();
        Set<HttpMethod> allowed = new LinkedHashSet<>(failure.getSupportedHttpMethods());
        if (allowed.contains(HttpMethod.GET)) allowed.add(HttpMethod.HEAD);
        allowed.add(HttpMethod.OPTIONS);
        headers.setAllow(allowed);
        return report(new Rejection(405, "route.methodNotAllowed", "该资源不支持此方法。"), request, headers);
    }

    @ExceptionHandler(NoResourceFoundException.class)
    ResponseEntity<?> missing(HttpServletRequest request) {
        return problem(new Rejection(404, "route.missing", "该路径不存在。"), request);
    }

    @ExceptionHandler(HttpMediaTypeNotAcceptableException.class)
    ResponseEntity<?> unacceptable(HttpServletRequest request) {
        return problem(new Rejection(406, "request.notAcceptable", "请接受 application/hal+json。"), request);
    }

    @ExceptionHandler({HttpMessageNotReadableException.class, HttpMediaTypeNotSupportedException.class})
    ResponseEntity<?> malformed(HttpServletRequest request) {
        return problem(Rejection.malformed("请使用 application/json 提交合法的 JSON 对象。"), request);
    }

    @ExceptionHandler({DataAccessException.class, UncheckedIOException.class})
    ResponseEntity<?> unavailable(RuntimeException cause, HttpServletRequest request) {
        log.error("Failed to process {}", request.getRequestURI(), cause);
        return problem(new Rejection(500, "internal.error", "服务暂时无法处理请求。"), request);
    }

    private ResponseEntity<?> report(Rejection failure, HttpServletRequest request, HttpHeaders headers) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("type", "https://evidence.local/problems/" + failure.code);
        body.put("title", HttpStatus.valueOf(failure.status).getReasonPhrase());
        body.put("status", failure.status);
        body.put("detail", failure.getMessage());
        body.put("instance", request.getRequestURI());
        body.put("code", failure.code);
        body.putAll(failure.extensions);
        return ResponseEntity.status(failure.status).headers(headers).contentType(MediaType.APPLICATION_PROBLEM_JSON)
                .cacheControl(CacheControl.noStore()).body(body);
    }
}
