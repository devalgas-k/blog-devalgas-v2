package com.devalgas.service.custom;

import com.devalgas.domain.CookieConsent;
import com.devalgas.domain.enumeration.CookieConsentAction;
import com.devalgas.repository.CookieConsentRepository;
import com.devalgas.service.dto.custom.CookieConsentRequestExtDTO;
import java.time.Clock;
import java.time.Instant;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Keeps the proof of each cookie choice (one row per action, insert only).
 */
@Service
@Transactional
public class CookieConsentServiceExt {

    private final CookieConsentRepository cookieConsentRepository;
    private final Clock clock;

    public CookieConsentServiceExt(CookieConsentRepository cookieConsentRepository, Clock publicClockExt) {
        this.cookieConsentRepository = cookieConsentRepository;
        this.clock = publicClockExt;
    }

    public void record(CookieConsentRequestExtDTO request) {
        Instant now = Instant.now(clock);
        boolean withdraw = request.action() == CookieConsentAction.WITHDRAW;
        cookieConsentRepository.save(
            new CookieConsent()
                .visitorKey(request.visitorKey().trim())
                .policyVersion(request.policyVersion().trim())
                .analytics(!withdraw && request.analytics())
                .action(request.action())
                .consentAt(now)
                .withdrawnAt(withdraw ? now : null)
        );
    }
}
