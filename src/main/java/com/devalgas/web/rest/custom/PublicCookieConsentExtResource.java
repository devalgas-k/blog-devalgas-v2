package com.devalgas.web.rest.custom;

import com.devalgas.service.custom.CookieConsentServiceExt;
import com.devalgas.service.custom.RateLimiterExt;
import com.devalgas.service.dto.custom.CookieConsentRequestExtDTO;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/**
 * Public endpoint that logs cookie consent choices.
 */
@RestController
@RequestMapping("/api/public")
public class PublicCookieConsentExtResource {

    private final CookieConsentServiceExt cookieConsentService;
    private final RateLimiterExt rateLimiter;

    public PublicCookieConsentExtResource(
        CookieConsentServiceExt cookieConsentService,
        @Qualifier("cookieConsentRateLimiterExt") RateLimiterExt rateLimiter
    ) {
        this.cookieConsentService = cookieConsentService;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping("/cookie-consents")
    public ResponseEntity<Void> record(@Valid @RequestBody CookieConsentRequestExtDTO request, HttpServletRequest httpRequest) {
        if (!rateLimiter.tryAcquire(httpRequest.getRemoteAddr())) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS);
        }
        cookieConsentService.record(request);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
