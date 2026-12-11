package com.devalgas.repository.custom;

import com.devalgas.domain.Article;
import com.devalgas.domain.enumeration.ArticleStatus;
import java.time.Instant;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Read queries on {@link Article} for the public blog.
 */
@Repository
public interface ArticleExtRepository extends JpaRepository<Article, Long>, JpaSpecificationExecutor<Article> {
    @Query(
        "select article from Article article left join fetch article.category left join fetch article.tagses " +
            "where article.slug = :slug and article.status = :status"
    )
    Optional<Article> findOneBySlugAndStatusWithRelationships(@Param("slug") String slug, @Param("status") ArticleStatus status);

    @Query(
        "select distinct article from Article article left join fetch article.category left join fetch article.tagses where article in :articles"
    )
    List<Article> fetchRelationships(@Param("articles") Collection<Article> articles);

    Optional<Article> findFirstByStatusAndPublishedAtLessThanOrderByPublishedAtDesc(ArticleStatus status, Instant publishedAt);

    Optional<Article> findFirstByStatusAndPublishedAtGreaterThanOrderByPublishedAtAsc(ArticleStatus status, Instant publishedAt);
}
