package com.devalgas.domain.enumeration;

/**
 * The NewsletterStatus enumeration.
 */
public enum NewsletterStatus {
    PENDING("En attente de confirmation"),
    CONFIRMED("Abonné"),
    UNSUBSCRIBED("Désabonné");

    private final String value;

    NewsletterStatus(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
