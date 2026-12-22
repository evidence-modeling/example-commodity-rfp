package dev.evidence.commodity;

import org.springframework.context.annotation.Configuration;
import org.springframework.core.MethodParameter;
import org.springframework.web.bind.support.WebDataBinderFactory;
import org.springframework.web.context.request.NativeWebRequest;
import org.springframework.web.method.support.HandlerMethodArgumentResolver;
import org.springframework.web.method.support.ModelAndViewContainer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.time.Instant;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Configuration(proxyBeanMethods = false)
class FixtureIdentity implements WebMvcConfigurer, HandlerMethodArgumentResolver {
    @Override
    public void addArgumentResolvers(List<HandlerMethodArgumentResolver> resolvers) {
        resolvers.add(this);
    }

    @Override
    public boolean supportsParameter(MethodParameter parameter) {
        return parameter.getParameterType() == Caller.class;
    }

    @Override
    public Caller resolveArgument(MethodParameter parameter, ModelAndViewContainer container,
                                  NativeWebRequest request, WebDataBinderFactory binder) {
        String actor = request.getHeader("x-evidence-actor");
        String role = request.getHeader("x-evidence-role");
        int split = actor == null ? -1 : actor.indexOf(':');
        if (role == null || role.isBlank() || split < 1 || split > 191
                || !actor.substring(split + 1).equals(role) || !actor.substring(0, split).matches("[A-Za-z0-9_.-]+")) {
            throw new Rejection(401, "auth.unauthenticated", "请提供相互匹配的角色与调用方身份。");
        }
        String asOf = request.getHeader("x-evidence-asof");
        try {
            Instant now = asOf == null ? Instant.now() : Instant.parse(asOf);
            return new Caller(actor.substring(0, split), role, now.truncatedTo(ChronoUnit.MICROS));
        } catch (DateTimeParseException invalidTime) {
            throw Rejection.malformed("x-evidence-asof 必须是带时区的时间戳。");
        }
    }
}
