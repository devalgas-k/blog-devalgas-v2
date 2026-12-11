package com.devalgas.service.custom;

import com.devalgas.domain.Article;
import com.devalgas.domain.Category;
import com.devalgas.domain.enumeration.ArticleStatus;
import com.devalgas.domain.enumeration.ProjectStatus;
import com.devalgas.repository.CategoryRepository;
import com.devalgas.repository.custom.ArticleExtRepository;
import com.devalgas.repository.custom.ExpertiseExtRepository;
import com.devalgas.repository.custom.ProjectExtRepository;
import com.devalgas.repository.custom.ServiceOfferingExtRepository;
import com.devalgas.repository.custom.TechnologyExtRepository;
import com.devalgas.service.dto.custom.PublicArticleExtDTO;
import com.devalgas.service.dto.custom.PublicArticleSummaryExtDTO;
import com.devalgas.service.dto.custom.PublicCategoryExtDTO;
import com.devalgas.service.dto.custom.PublicExpertiseExtDTO;
import com.devalgas.service.dto.custom.PublicPageExtDTO;
import com.devalgas.service.dto.custom.PublicProjectExtDTO;
import com.devalgas.service.dto.custom.PublicServiceOfferingExtDTO;
import com.devalgas.service.dto.custom.PublicTechnologyExtDTO;
import com.devalgas.service.mapper.custom.PublicContentExtMapper;
import jakarta.persistence.criteria.Join;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

/**
 * Read-only access to the content shown on the public site. Only active or published content is returned.
 */
@Service
@Transactional(readOnly = true)
public class PublicContentServiceExt {

    public static final int MAX_PAGE_SIZE = 50;

    private final TechnologyExtRepository technologyRepository;
    private final ExpertiseExtRepository expertiseRepository;
    private final ServiceOfferingExtRepository serviceOfferingRepository;
    private final ProjectExtRepository projectRepository;
    private final ArticleExtRepository articleRepository;
    private final CategoryRepository categoryRepository;
    private final PublicContentExtMapper mapper;

    public PublicContentServiceExt(
        TechnologyExtRepository technologyRepository,
        ExpertiseExtRepository expertiseRepository,
        ServiceOfferingExtRepository serviceOfferingRepository,
        ProjectExtRepository projectRepository,
        ArticleExtRepository articleRepository,
        CategoryRepository categoryRepository,
        PublicContentExtMapper mapper
    ) {
        this.technologyRepository = technologyRepository;
        this.expertiseRepository = expertiseRepository;
        this.serviceOfferingRepository = serviceOfferingRepository;
        this.projectRepository = projectRepository;
        this.articleRepository = articleRepository;
        this.categoryRepository = categoryRepository;
        this.mapper = mapper;
    }

    public List<PublicTechnologyExtDTO> findTechnologies() {
        return technologyRepository.findByActiveTrueOrderByDisplayOrderAscNameAsc().stream().map(mapper::toDto).toList();
    }

    public List<PublicExpertiseExtDTO> findExpertises() {
        return expertiseRepository.findByActiveTrueOrderByDisplayOrderAscTitleAsc().stream().map(mapper::toDto).toList();
    }

    public List<PublicServiceOfferingExtDTO> findServiceOfferings() {
        return serviceOfferingRepository.findByActiveTrueOrderByDisplayOrderAscTitleAsc().stream().map(mapper::toDto).toList();
    }

    public List<PublicProjectExtDTO> findProjects() {
        return projectRepository.findAllVisibleWithTechnologies(ProjectStatus.ARCHIVED).stream().map(mapper::toDto).toList();
    }

    public List<PublicCategoryExtDTO> findCategories() {
        return categoryRepository
            .findAll(Sort.by("name"))
            .stream()
            .sorted(Comparator.comparing(Category::getName, Comparator.nullsLast(Comparator.naturalOrder())))
            .map(mapper::toDto)
            .toList();
    }

    public PublicPageExtDTO<PublicArticleSummaryExtDTO> findArticles(int page, int size, String categorySlug, String query) {
        PageRequest pageRequest = PageRequest.of(
            Math.max(page, 0),
            Math.clamp(size, 1, MAX_PAGE_SIZE),
            Sort.by(Sort.Order.desc("publishedAt"), Sort.Order.desc("id"))
        );
        Page<Article> result = articleRepository.findAll(publishedArticles(categorySlug, query), pageRequest);
        Map<Long, Article> withRelationships = result.isEmpty()
            ? Map.of()
            : articleRepository
                  .fetchRelationships(result.getContent())
                  .stream()
                  .collect(Collectors.toMap(Article::getId, Function.identity()));
        List<PublicArticleSummaryExtDTO> content = result
            .getContent()
            .stream()
            .map(article -> mapper.toSummaryDto(withRelationships.getOrDefault(article.getId(), article)))
            .toList();
        return PublicPageExtDTO.of(result, content);
    }

    public Optional<PublicArticleExtDTO> findArticle(String slug) {
        return articleRepository.findOneBySlugAndStatusWithRelationships(slug, ArticleStatus.PUBLISHED).map(article -> {
            Article previous = null;
            Article next = null;
            if (article.getPublishedAt() != null) {
                previous = articleRepository
                    .findFirstByStatusAndPublishedAtLessThanOrderByPublishedAtDesc(ArticleStatus.PUBLISHED, article.getPublishedAt())
                    .orElse(null);
                next = articleRepository
                    .findFirstByStatusAndPublishedAtGreaterThanOrderByPublishedAtAsc(ArticleStatus.PUBLISHED, article.getPublishedAt())
                    .orElse(null);
            }
            return mapper.toDto(article, previous, next);
        });
    }

    static Specification<Article> publishedArticles(String categorySlug, String query) {
        return (root, criteriaQuery, cb) -> {
            var predicate = cb.equal(root.get("status"), ArticleStatus.PUBLISHED);
            if (StringUtils.hasText(categorySlug)) {
                Join<Article, Category> category = root.join("category");
                predicate = cb.and(predicate, cb.equal(category.get("slug"), categorySlug.trim()));
            }
            if (StringUtils.hasText(query)) {
                String pattern = "%" + escapeLike(query.trim().toLowerCase(Locale.ROOT)) + "%";
                predicate = cb.and(
                    predicate,
                    cb.or(cb.like(cb.lower(root.get("title")), pattern, '\\'), cb.like(cb.lower(root.get("excerpt")), pattern, '\\'))
                );
            }
            return predicate;
        };
    }

    private static String escapeLike(String value) {
        return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }
}
