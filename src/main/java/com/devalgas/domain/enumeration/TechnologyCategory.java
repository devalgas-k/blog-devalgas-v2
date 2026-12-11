package com.devalgas.domain.enumeration;

/**
 * The TechnologyCategory enumeration.
 */
public enum TechnologyCategory {
    BACKEND("Backend"),
    FRONTEND("Frontend"),
    DATABASE("Base de données"),
    DEVOPS("DevOps"),
    OBSERVABILITY("Observabilité"),
    CLOUD("Cloud"),
    AI("Intelligence artificielle"),
    OTHER("Autre");

    private final String value;

    TechnologyCategory(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
