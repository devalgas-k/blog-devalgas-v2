package com.devalgas.service.dto.custom;

import java.time.Instant;
import java.util.List;

/**
 * Public view of a published article, with its sanitized HTML content and its neighbours.
 */
public record PublicArticleExtDTO(
    Long id,
    String title,
    String slug,
    String excerpt,
    String contentHtml,
    String coverPath,
    Instant publishedAt,
    Instant updatedAt,
    Integer readingTime,
    String seoTitle,
    String seoDescription,
    PublicCategoryExtDTO category,
    List<PublicTagExtDTO> tags,
    PublicArticleLinkExtDTO previous,
    PublicArticleLinkExtDTO next
) {}
