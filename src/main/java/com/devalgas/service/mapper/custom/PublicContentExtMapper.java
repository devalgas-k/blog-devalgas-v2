package com.devalgas.service.mapper.custom;

import com.devalgas.domain.Article;
import com.devalgas.domain.Category;
import com.devalgas.domain.Expertise;
import com.devalgas.domain.Project;
import com.devalgas.domain.ServiceOffering;
import com.devalgas.domain.Tag;
import com.devalgas.domain.Technology;
import com.devalgas.service.custom.HtmlSanitizerExt;
import com.devalgas.service.dto.custom.PublicArticleExtDTO;
import com.devalgas.service.dto.custom.PublicArticleLinkExtDTO;
import com.devalgas.service.dto.custom.PublicArticleSummaryExtDTO;
import com.devalgas.service.dto.custom.PublicCategoryExtDTO;
import com.devalgas.service.dto.custom.PublicExpertiseExtDTO;
import com.devalgas.service.dto.custom.PublicProjectExtDTO;
import com.devalgas.service.dto.custom.PublicServiceOfferingExtDTO;
import com.devalgas.service.dto.custom.PublicTagExtDTO;
import com.devalgas.service.dto.custom.PublicTechnologyExtDTO;
import java.util.Comparator;
import java.util.List;
import java.util.Set;
import org.springframework.stereotype.Component;

/**
 * Maps entities to the public DTOs: only public fields, HTML sanitized.
 * Written by hand rather than with MapStruct because every HTML field goes through the sanitizer.
 */
@Component
public class PublicContentExtMapper {

    private final HtmlSanitizerExt sanitizer;

    public PublicContentExtMapper(HtmlSanitizerExt sanitizer) {
        this.sanitizer = sanitizer;
    }

    public PublicTechnologyExtDTO toDto(Technology technology) {
        return new PublicTechnologyExtDTO(
            technology.getId(),
            technology.getName(),
            technology.getCategory(),
            technology.getLogoPath(),
            technology.getWebsiteUrl()
        );
    }

    public PublicExpertiseExtDTO toDto(Expertise expertise) {
        return new PublicExpertiseExtDTO(
            expertise.getId(),
            expertise.getTitle(),
            expertise.getSlug(),
            expertise.getDescription(),
            expertise.getIcon()
        );
    }

    public PublicServiceOfferingExtDTO toDto(ServiceOffering offering) {
        return new PublicServiceOfferingExtDTO(
            offering.getId(),
            offering.getTitle(),
            offering.getSlug(),
            offering.getType(),
            offering.getDescription(),
            offering.getPriceFrom(),
            offering.getCurrency(),
            offering.getPriceLabel()
        );
    }

    public PublicProjectExtDTO toDto(Project project) {
        List<PublicTechnologyExtDTO> technologies = project
            .getTechnologieses()
            .stream()
            .sorted(Comparator.comparing(Technology::getName, Comparator.nullsLast(Comparator.naturalOrder())))
            .map(this::toDto)
            .toList();
        return new PublicProjectExtDTO(
            project.getId(),
            project.getTitle(),
            project.getSlug(),
            project.getSummary(),
            sanitizer.sanitize(project.getContentHtml()),
            project.getCoverPath(),
            project.getDemoUrl(),
            project.getSourceCodeUrl(),
            project.getStatus(),
            Boolean.TRUE.equals(project.getFeatured()),
            project.getStartDate(),
            project.getEndDate(),
            technologies
        );
    }

    public PublicCategoryExtDTO toDto(Category category) {
        if (category == null) {
            return null;
        }
        return new PublicCategoryExtDTO(category.getId(), category.getName(), category.getSlug(), category.getDescription());
    }

    public PublicTagExtDTO toDto(Tag tag) {
        return new PublicTagExtDTO(tag.getId(), tag.getName(), tag.getSlug());
    }

    public PublicArticleSummaryExtDTO toSummaryDto(Article article) {
        return new PublicArticleSummaryExtDTO(
            article.getId(),
            article.getTitle(),
            article.getSlug(),
            article.getExcerpt(),
            article.getCoverPath(),
            article.getPublishedAt(),
            article.getReadingTime(),
            toDto(article.getCategory()),
            tags(article.getTagses())
        );
    }

    public PublicArticleExtDTO toDto(Article article, Article previous, Article next) {
        return new PublicArticleExtDTO(
            article.getId(),
            article.getTitle(),
            article.getSlug(),
            article.getExcerpt(),
            sanitizer.sanitize(article.getContentHtml()),
            article.getCoverPath(),
            article.getPublishedAt(),
            article.getUpdatedAt(),
            article.getReadingTime(),
            article.getSeoTitle(),
            article.getSeoDescription(),
            toDto(article.getCategory()),
            tags(article.getTagses()),
            link(previous),
            link(next)
        );
    }

    private PublicArticleLinkExtDTO link(Article article) {
        return article == null ? null : new PublicArticleLinkExtDTO(article.getTitle(), article.getSlug());
    }

    private List<PublicTagExtDTO> tags(Set<Tag> tags) {
        return tags
            .stream()
            .sorted(Comparator.comparing(Tag::getName, Comparator.nullsLast(Comparator.naturalOrder())))
            .map(this::toDto)
            .toList();
    }
}
