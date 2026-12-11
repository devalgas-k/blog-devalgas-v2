package com.devalgas.service.dto.custom;

import java.time.Instant;
import java.util.List;

/**
 * Public view of an article in a list (no content).
 */
public record PublicArticleSummaryExtDTO(
    Long id,
    String title,
    String slug,
    String excerpt,
    String coverPath,
    Instant publishedAt,
    Integer readingTime,
    PublicCategoryExtDTO category,
    List<PublicTagExtDTO> tags
) {}
