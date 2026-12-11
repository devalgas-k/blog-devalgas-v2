package com.devalgas.domain.enumeration;

/**
 * ============================================================
 * ENUMERATIONS
 * Valeurs stockées en snake_case minuscule côté base
 * (ex. ContactSubject.SITE_VITRINE → 'site_vitrine').
 * Les libellés n'utilisent pas d'apostrophe droite ('), qui casse
 * la génération TypeScript. Utiliser ’ (U+2019) si nécessaire.
 * ============================================================
 */
public enum SkillCategory {
    BACKEND("Backend"),
    FRONTEND("Frontend"),
    DATABASE("Base de données"),
    DEVOPS("DevOps"),
    OBSERVABILITY("Observabilité");

    private final String value;

    SkillCategory(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
