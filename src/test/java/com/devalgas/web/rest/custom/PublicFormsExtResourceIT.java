package com.devalgas.web.rest.custom;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.devalgas.IntegrationTest;
import com.devalgas.domain.ContactMessage;
import com.devalgas.domain.CookieConsent;
import com.devalgas.domain.NewsletterSubscription;
import com.devalgas.domain.enumeration.ContactMessageStatus;
import com.devalgas.domain.enumeration.NewsletterStatus;
import com.devalgas.repository.ContactMessageRepository;
import com.devalgas.repository.CookieConsentRepository;
import com.devalgas.repository.custom.NewsletterSubscriptionExtRepository;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

/**
 * Anonymous calls on purpose: the public forms must work without authentication.
 * Each request uses its own remote address so the rate limiters do not interfere between tests.
 */
@IntegrationTest
@AutoConfigureMockMvc
@Transactional
class PublicFormsExtResourceIT {

    private static final AtomicInteger IP = new AtomicInteger(1);

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper om;

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @Autowired
    private NewsletterSubscriptionExtRepository newsletterRepository;

    @Autowired
    private CookieConsentRepository cookieConsentRepository;

    private MockHttpServletRequestBuilder postJson(String url, Object body, String ip) {
        return post(url)
            .contentType(MediaType.APPLICATION_JSON)
            .content(om.writeValueAsBytes(body))
            .with(request -> {
                request.setRemoteAddr(ip);
                return request;
            });
    }

    private String newIp() {
        return "10.0.0." + IP.getAndIncrement();
    }

    private Map<String, Object> contact(String email, String website) {
        return Map.of(
            "name",
            "Ada Lovelace",
            "email",
            email,
            "subject",
            "REGIE",
            "message",
            "Bonjour, je cherche un développeur pour une mission.",
            "consent",
            true,
            "website",
            website
        );
    }

    @Test
    void contactIsStoredWithStatusNew() throws Exception {
        long before = contactMessageRepository.count();
        mockMvc.perform(postJson("/api/public/contact", contact("ADA@example.com", ""), newIp())).andExpect(status().isAccepted());

        assertThat(contactMessageRepository.count()).isEqualTo(before + 1);
        ContactMessage saved = contactMessageRepository
            .findAll()
            .stream()
            .filter(m -> "ada@example.com".equals(m.getEmail()))
            .findFirst()
            .orElseThrow();
        assertThat(saved.getStatus()).isEqualTo(ContactMessageStatus.NEW);
        assertThat(saved.getCreatedAt()).isNotNull();
    }

    @Test
    void contactHoneypotIsSilentlyDropped() throws Exception {
        long before = contactMessageRepository.count();
        mockMvc
            .perform(postJson("/api/public/contact", contact("bot@example.com", "http://spam"), newIp()))
            .andExpect(status().isAccepted());
        assertThat(contactMessageRepository.count()).isEqualTo(before);
    }

    @Test
    void contactRejectsInvalidInput() throws Exception {
        mockMvc
            .perform(postJson("/api/public/contact", Map.of("name", "A", "email", "nope", "message", "short", "consent", false), newIp()))
            .andExpect(status().isBadRequest());
    }

    @Test
    void contactIsRateLimited() throws Exception {
        String ip = newIp();
        for (int i = 0; i < 5; i++) {
            mockMvc.perform(postJson("/api/public/contact", contact("rate" + i + "@example.com", ""), ip)).andExpect(status().isAccepted());
        }
        mockMvc.perform(postJson("/api/public/contact", contact("rate6@example.com", ""), ip)).andExpect(status().isTooManyRequests());
    }

    @Test
    void newsletterDoubleOptInLifecycle() throws Exception {
        mockMvc
            .perform(postJson("/api/public/newsletter/subscribe", Map.of("email", "Reader@Example.com", "consent", true), newIp()))
            .andExpect(status().isAccepted());

        NewsletterSubscription pending = newsletterRepository.findOneByEmailIgnoreCase("reader@example.com").orElseThrow();
        assertThat(pending.getStatus()).isEqualTo(NewsletterStatus.PENDING);
        assertThat(pending.getConsent()).isTrue();

        mockMvc
            .perform(postJson("/api/public/newsletter/confirm", Map.of("token", pending.getConfirmationToken().toString()), newIp()))
            .andExpect(status().isNoContent());
        assertThat(newsletterRepository.findById(pending.getId()).orElseThrow().getStatus()).isEqualTo(NewsletterStatus.CONFIRMED);

        // Subscribing again does not reveal anything and does not reset the confirmed subscription
        mockMvc
            .perform(postJson("/api/public/newsletter/subscribe", Map.of("email", "reader@example.com", "consent", true), newIp()))
            .andExpect(status().isAccepted());
        assertThat(newsletterRepository.findById(pending.getId()).orElseThrow().getStatus()).isEqualTo(NewsletterStatus.CONFIRMED);

        mockMvc
            .perform(postJson("/api/public/newsletter/unsubscribe", Map.of("token", pending.getUnsubscribeToken().toString()), newIp()))
            .andExpect(status().isNoContent());
        NewsletterSubscription ended = newsletterRepository.findById(pending.getId()).orElseThrow();
        assertThat(ended.getStatus()).isEqualTo(NewsletterStatus.UNSUBSCRIBED);
        assertThat(ended.getUnsubscribedAt()).isNotNull();

        // The old confirmation link no longer works once unsubscribed
        mockMvc
            .perform(postJson("/api/public/newsletter/confirm", Map.of("token", pending.getConfirmationToken().toString()), newIp()))
            .andExpect(status().isNotFound());
    }

    @Test
    void newsletterRejectsMissingConsentAndUnknownTokens() throws Exception {
        mockMvc
            .perform(postJson("/api/public/newsletter/subscribe", Map.of("email", "noconsent@example.com", "consent", false), newIp()))
            .andExpect(status().isBadRequest());
        mockMvc
            .perform(postJson("/api/public/newsletter/confirm", Map.of("token", UUID.randomUUID().toString()), newIp()))
            .andExpect(status().isNotFound());
        mockMvc
            .perform(postJson("/api/public/newsletter/unsubscribe", Map.of("token", UUID.randomUUID().toString()), newIp()))
            .andExpect(status().isNotFound());
    }

    @Test
    void cookieConsentIsLogged() throws Exception {
        long before = cookieConsentRepository.count();
        String visitor = UUID.randomUUID().toString();
        mockMvc
            .perform(
                postJson(
                    "/api/public/cookie-consents",
                    Map.of("visitorKey", visitor, "policyVersion", "2026-12", "analytics", true, "action", "WITHDRAW"),
                    newIp()
                )
            )
            .andExpect(status().isCreated());
        assertThat(cookieConsentRepository.count()).isEqualTo(before + 1);
        CookieConsent saved = cookieConsentRepository
            .findAll()
            .stream()
            .filter(c -> visitor.equals(c.getVisitorKey()))
            .findFirst()
            .orElseThrow();
        assertThat(saved.getAnalytics()).isFalse();
        assertThat(saved.getWithdrawnAt()).isNotNull();
    }
}
