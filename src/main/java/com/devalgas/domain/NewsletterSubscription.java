package com.devalgas.domain;

import com.devalgas.domain.enumeration.NewsletterStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.time.Instant;
import java.util.UUID;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * ============================================================
 * NEWSLETTER
 * Les tokens sont des UUID. Ils ne sont jamais lisibles par le
 * client anonyme : confirmation et désinscription passent par
 * les fonctions confirm_newsletter() et unsubscribe_newsletter().
 * ============================================================
 */
@Schema(
    description = "============================================================\nNEWSLETTER\nLes tokens sont des UUID. Ils ne sont jamais lisibles par le\nclient anonyme : confirmation et désinscription passent par\nles fonctions confirm_newsletter() et unsubscribe_newsletter().\n============================================================"
)
@Entity
@Table(name = "newsletter_subscription")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class NewsletterSubscription implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Size(max = 254)
    @Pattern(regexp = "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")
    @Column(name = "email", length = 254, nullable = false, unique = true)
    private String email;

    @NotNull
    @Column(name = "consent", nullable = false)
    private Boolean consent;

    @NotNull
    @Column(name = "consent_at", nullable = false)
    private Instant consentAt;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private NewsletterStatus status;

    @NotNull
    @Column(name = "confirmation_token", nullable = false, unique = true)
    private UUID confirmationToken;

    @NotNull
    @Column(name = "unsubscribe_token", nullable = false, unique = true)
    private UUID unsubscribeToken;

    @NotNull
    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "confirmed_at")
    private Instant confirmedAt;

    @Column(name = "unsubscribed_at")
    private Instant unsubscribedAt;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public NewsletterSubscription id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return this.email;
    }

    public NewsletterSubscription email(String email) {
        this.setEmail(email);
        return this;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Boolean getConsent() {
        return this.consent;
    }

    public NewsletterSubscription consent(Boolean consent) {
        this.setConsent(consent);
        return this;
    }

    public void setConsent(Boolean consent) {
        this.consent = consent;
    }

    public Instant getConsentAt() {
        return this.consentAt;
    }

    public NewsletterSubscription consentAt(Instant consentAt) {
        this.setConsentAt(consentAt);
        return this;
    }

    public void setConsentAt(Instant consentAt) {
        this.consentAt = consentAt;
    }

    public NewsletterStatus getStatus() {
        return this.status;
    }

    public NewsletterSubscription status(NewsletterStatus status) {
        this.setStatus(status);
        return this;
    }

    public void setStatus(NewsletterStatus status) {
        this.status = status;
    }

    public UUID getConfirmationToken() {
        return this.confirmationToken;
    }

    public NewsletterSubscription confirmationToken(UUID confirmationToken) {
        this.setConfirmationToken(confirmationToken);
        return this;
    }

    public void setConfirmationToken(UUID confirmationToken) {
        this.confirmationToken = confirmationToken;
    }

    public UUID getUnsubscribeToken() {
        return this.unsubscribeToken;
    }

    public NewsletterSubscription unsubscribeToken(UUID unsubscribeToken) {
        this.setUnsubscribeToken(unsubscribeToken);
        return this;
    }

    public void setUnsubscribeToken(UUID unsubscribeToken) {
        this.unsubscribeToken = unsubscribeToken;
    }

    public Instant getCreatedAt() {
        return this.createdAt;
    }

    public NewsletterSubscription createdAt(Instant createdAt) {
        this.setCreatedAt(createdAt);
        return this;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getConfirmedAt() {
        return this.confirmedAt;
    }

    public NewsletterSubscription confirmedAt(Instant confirmedAt) {
        this.setConfirmedAt(confirmedAt);
        return this;
    }

    public void setConfirmedAt(Instant confirmedAt) {
        this.confirmedAt = confirmedAt;
    }

    public Instant getUnsubscribedAt() {
        return this.unsubscribedAt;
    }

    public NewsletterSubscription unsubscribedAt(Instant unsubscribedAt) {
        this.setUnsubscribedAt(unsubscribedAt);
        return this;
    }

    public void setUnsubscribedAt(Instant unsubscribedAt) {
        this.unsubscribedAt = unsubscribedAt;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof NewsletterSubscription)) {
            return false;
        }
        return getId() != null && getId().equals(((NewsletterSubscription) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "NewsletterSubscription{" +
            "id=" + getId() +
            ", email='" + getEmail() + "'" +
            ", consent='" + getConsent() + "'" +
            ", consentAt='" + getConsentAt() + "'" +
            ", status='" + getStatus() + "'" +
            ", confirmationToken='" + getConfirmationToken() + "'" +
            ", unsubscribeToken='" + getUnsubscribeToken() + "'" +
            ", createdAt='" + getCreatedAt() + "'" +
            ", confirmedAt='" + getConfirmedAt() + "'" +
            ", unsubscribedAt='" + getUnsubscribedAt() + "'" +
            "}";
    }
}
