package com.devalgas.domain.enumeration;

/**
 * The ServiceType enumeration.
 */
public enum ServiceType {
    REGIE("Mission en régie"),
    FORFAIT("Prestation au forfait");

    private final String value;

    ServiceType(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
