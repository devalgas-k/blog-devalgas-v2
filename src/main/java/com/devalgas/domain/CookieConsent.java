package com.devalgas.domain;

import com.devalgas.domain.enumeration.CookieConsentAction;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.time.Instant;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * ============================================================
 * COOKIE CONSENT
 * Insertion seule : chaque action crée une ligne (historique de
 * preuve de consentement). Plus de contrainte unique sur visitorKey.
 * ============================================================
 */
@Schema(
    description = "============================================================\nCOOKIE CONSENT\nInsertion seule : chaque action crée une ligne (historique de\npreuve de consentement). Plus de contrainte unique sur visitorKey.\n============================================================"
)
@Entity
@Table(name = "cookie_consent")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class CookieConsent implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Size(max = 128)
    @Column(name = "visitor_key", length = 128, nullable = false)
    private String visitorKey;

    @NotNull
    @Size(max = 30)
    @Column(name = "policy_version", length = 30, nullable = false)
    private String policyVersion;

    @NotNull
    @Column(name = "analytics", nullable = false)
    private Boolean analytics;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "action", nullable = false)
    private CookieConsentAction action;

    @NotNull
    @Column(name = "consent_at", nullable = false)
    private Instant consentAt;

    @Column(name = "withdrawn_at")
    private Instant withdrawnAt;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public CookieConsent id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getVisitorKey() {
        return this.visitorKey;
    }

    public CookieConsent visitorKey(String visitorKey) {
        this.setVisitorKey(visitorKey);
        return this;
    }

    public void setVisitorKey(String visitorKey) {
        this.visitorKey = visitorKey;
    }

    public String getPolicyVersion() {
        return this.policyVersion;
    }

    public CookieConsent policyVersion(String policyVersion) {
        this.setPolicyVersion(policyVersion);
        return this;
    }

    public void setPolicyVersion(String policyVersion) {
        this.policyVersion = policyVersion;
    }

    public Boolean getAnalytics() {
        return this.analytics;
    }

    public CookieConsent analytics(Boolean analytics) {
        this.setAnalytics(analytics);
        return this;
    }

    public void setAnalytics(Boolean analytics) {
        this.analytics = analytics;
    }

    public CookieConsentAction getAction() {
        return this.action;
    }

    public CookieConsent action(CookieConsentAction action) {
        this.setAction(action);
        return this;
    }

    public void setAction(CookieConsentAction action) {
        this.action = action;
    }

    public Instant getConsentAt() {
        return this.consentAt;
    }

    public CookieConsent consentAt(Instant consentAt) {
        this.setConsentAt(consentAt);
        return this;
    }

    public void setConsentAt(Instant consentAt) {
        this.consentAt = consentAt;
    }

    public Instant getWithdrawnAt() {
        return this.withdrawnAt;
    }

    public CookieConsent withdrawnAt(Instant withdrawnAt) {
        this.setWithdrawnAt(withdrawnAt);
        return this;
    }

    public void setWithdrawnAt(Instant withdrawnAt) {
        this.withdrawnAt = withdrawnAt;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof CookieConsent)) {
            return false;
        }
        return getId() != null && getId().equals(((CookieConsent) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "CookieConsent{" +
            "id=" + getId() +
            ", visitorKey='" + getVisitorKey() + "'" +
            ", policyVersion='" + getPolicyVersion() + "'" +
            ", analytics='" + getAnalytics() + "'" +
            ", action='" + getAction() + "'" +
            ", consentAt='" + getConsentAt() + "'" +
            ", withdrawnAt='" + getWithdrawnAt() + "'" +
            "}";
    }
}
