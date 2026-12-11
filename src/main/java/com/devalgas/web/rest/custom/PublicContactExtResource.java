package com.devalgas.web.rest.custom;

import com.devalgas.service.custom.ContactServiceExt;
import com.devalgas.service.custom.RateLimiterExt;
import com.devalgas.service.dto.custom.ContactRequestExtDTO;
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
 * Public contact form endpoint.
 */
@RestController
@RequestMapping("/api/public")
public class PublicContactExtResource {

    private final ContactServiceExt contactService;
    private final RateLimiterExt rateLimiter;

    public PublicContactExtResource(ContactServiceExt contactService, @Qualifier("contactRateLimiterExt") RateLimiterExt rateLimiter) {
        this.contactService = contactService;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping("/contact")
    public ResponseEntity<Void> sendMessage(@Valid @RequestBody ContactRequestExtDTO request, HttpServletRequest httpRequest) {
        if (!rateLimiter.tryAcquire(httpRequest.getRemoteAddr())) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS);
        }
        contactService.send(request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }
}
