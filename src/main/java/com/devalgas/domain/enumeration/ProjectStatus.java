package com.devalgas.domain.enumeration;

/**
 * The ProjectStatus enumeration.
 */
public enum ProjectStatus {
    IN_PROGRESS("En cours"),
    COMPLETED("Terminé"),
    ARCHIVED("Archivé");

    private final String value;

    ProjectStatus(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
