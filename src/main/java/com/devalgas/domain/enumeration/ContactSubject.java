package com.devalgas.domain.enumeration;

/**
 * The ContactSubject enumeration.
 */
public enum ContactSubject {
    REGIE("Mission en régie"),
    SITE_VITRINE("Création de site vitrine"),
    APPLICATION_WEB("Développement d’application web"),
    CONSEIL_TECHNIQUE("Conseil technique"),
    CV("Demande de CV"),
    SERVICE("Demande de renseignements sur les services"),
    AUTRE("Autre demande");

    private final String value;

    ContactSubject(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
