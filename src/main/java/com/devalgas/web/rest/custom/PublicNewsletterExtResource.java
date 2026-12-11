package com.devalgas.web.rest.custom;

import com.devalgas.service.custom.NewsletterServiceExt;
import com.devalgas.service.custom.RateLimiterExt;
import com.devalgas.service.dto.custom.NewsletterSubscribeExtDTO;
import com.devalgas.service.dto.custom.NewsletterTokenExtDTO;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.Locale;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/**
 * Public newsletter endpoints (double opt-in).
 */
@RestController
@RequestMapping("/api/public/newsletter")
public class PublicNewsletterExtResource {

    private final NewsletterServiceExt newsletterService;
    private final RateLimiterExt rateLimiter;

    public PublicNewsletterExtResource(
        NewsletterServiceExt newsletterService,
        @Qualifier("newsletterRateLimiterExt") RateLimiterExt rateLimiter
    ) {
        this.newsletterService = newsletterService;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping("/subscribe")
    public ResponseEntity<Void> subscribe(
        @Valid @RequestBody NewsletterSubscribeExtDTO request,
        Locale locale,
        HttpServletRequest httpRequest
    ) {
        if (!rateLimiter.tryAcquire(httpRequest.getRemoteAddr())) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS);
        }
        newsletterService.subscribe(request.email(), locale);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }

    @PostMapping("/confirm")
    public ResponseEntity<Void> confirm(@Valid @RequestBody NewsletterTokenExtDTO request) {
        if (!newsletterService.confirm(request.token())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/unsubscribe")
    public ResponseEntity<Void> unsubscribe(@Valid @RequestBody NewsletterTokenExtDTO request) {
        if (!newsletterService.unsubscribe(request.token())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        return ResponseEntity.noContent().build();
    }
}
