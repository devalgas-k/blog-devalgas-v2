package com.devalgas.domain.enumeration;

/**
 * The CookieConsentAction enumeration.
 */
public enum CookieConsentAction {
    ACCEPT_ALL("Tout accepter"),
    REJECT_OPTIONAL("Tout refuser"),
    CUSTOMIZE("Personnaliser"),
    WITHDRAW("Retirer mon consentement");

    private final String value;

    CookieConsentAction(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
