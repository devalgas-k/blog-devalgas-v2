package com.devalgas.domain.enumeration;

/**
 * The ArticleStatus enumeration.
 */
public enum ArticleStatus {
    DRAFT("Brouillon"),
    PUBLISHED("Publié"),
    ARCHIVED("Archivé");

    private final String value;

    ArticleStatus(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
