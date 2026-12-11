package com.devalgas.domain.enumeration;

/**
 * The ContactMessageStatus enumeration.
 */
public enum ContactMessageStatus {
    NEW("Nouveau"),
    READ("Lu"),
    REPLIED("Répondu"),
    ARCHIVED("Archivé");

    private final String value;

    ContactMessageStatus(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
