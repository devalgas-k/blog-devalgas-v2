package com.devalgas.domain;

import com.devalgas.domain.enumeration.ArticleStatus;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/**
 * ============================================================
 * BLOG - ARTICLES
 * content → contentMd (source éditée) + contentHtml (rendu public).
 * renderVersion : version du moteur Markdown ayant produit contentHtml.
 * Un article dont renderVersion est inférieur à la version courante
 * doit être recalculé.
 * ============================================================
 */
@Schema(
    description = "============================================================\nBLOG - ARTICLES\ncontent → contentMd (source éditée) + contentHtml (rendu public).\nrenderVersion : version du moteur Markdown ayant produit contentHtml.\nUn article dont renderVersion est inférieur à la version courante\ndoit être recalculé.\n============================================================"
)
@Entity
@Table(name = "article")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Article implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Size(max = 200)
    @Column(name = "title", length = 200, nullable = false)
    private String title;

    @NotNull
    @Size(max = 220)
    @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$")
    @Column(name = "slug", length = 220, nullable = false, unique = true)
    private String slug;

    @NotNull
    @Size(max = 500)
    @Column(name = "excerpt", length = 500, nullable = false)
    private String excerpt;

    @JdbcTypeCode(SqlTypes.LONGVARCHAR)
    @Column(name = "content_md", nullable = false)
    private String contentMd;

    @JdbcTypeCode(SqlTypes.LONGVARCHAR)
    @Column(name = "content_html", nullable = false)
    private String contentHtml;

    @NotNull
    @Min(value = 1)
    @Column(name = "render_version", nullable = false)
    private Integer renderVersion;

    @Size(max = 500)
    @Column(name = "cover_path", length = 500)
    private String coverPath;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private ArticleStatus status;

    @Column(name = "published_at")
    private Instant publishedAt;

    @NotNull
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @Min(value = 1)
    @Column(name = "reading_time")
    private Integer readingTime;

    @Size(max = 200)
    @Column(name = "seo_title", length = 200)
    private String seoTitle;

    @Size(max = 300)
    @Column(name = "seo_description", length = 300)
    private String seoDescription;

    @ManyToOne(optional = false)
    @NotNull
    private Category category;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_article__tags",
        joinColumns = @JoinColumn(name = "article_id"),
        inverseJoinColumns = @JoinColumn(name = "tags_id")
    )
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "articleses" }, allowSetters = true)
    private Set<Tag> tagses = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Article id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return this.title;
    }

    public Article title(String title) {
        this.setTitle(title);
        return this;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSlug() {
        return this.slug;
    }

    public Article slug(String slug) {
        this.setSlug(slug);
        return this;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getExcerpt() {
        return this.excerpt;
    }

    public Article excerpt(String excerpt) {
        this.setExcerpt(excerpt);
        return this;
    }

    public void setExcerpt(String excerpt) {
        this.excerpt = excerpt;
    }

    public String getContentMd() {
        return this.contentMd;
    }

    public Article contentMd(String contentMd) {
        this.setContentMd(contentMd);
        return this;
    }

    public void setContentMd(String contentMd) {
        this.contentMd = contentMd;
    }

    public String getContentHtml() {
        return this.contentHtml;
    }

    public Article contentHtml(String contentHtml) {
        this.setContentHtml(contentHtml);
        return this;
    }

    public void setContentHtml(String contentHtml) {
        this.contentHtml = contentHtml;
    }

    public Integer getRenderVersion() {
        return this.renderVersion;
    }

    public Article renderVersion(Integer renderVersion) {
        this.setRenderVersion(renderVersion);
        return this;
    }

    public void setRenderVersion(Integer renderVersion) {
        this.renderVersion = renderVersion;
    }

    public String getCoverPath() {
        return this.coverPath;
    }

    public Article coverPath(String coverPath) {
        this.setCoverPath(coverPath);
        return this;
    }

    public void setCoverPath(String coverPath) {
        this.coverPath = coverPath;
    }

    public ArticleStatus getStatus() {
        return this.status;
    }

    public Article status(ArticleStatus status) {
        this.setStatus(status);
        return this;
    }

    public void setStatus(ArticleStatus status) {
        this.status = status;
    }

    public Instant getPublishedAt() {
        return this.publishedAt;
    }

    public Article publishedAt(Instant publishedAt) {
        this.setPublishedAt(publishedAt);
        return this;
    }

    public void setPublishedAt(Instant publishedAt) {
        this.publishedAt = publishedAt;
    }

    public Instant getUpdatedAt() {
        return this.updatedAt;
    }

    public Article updatedAt(Instant updatedAt) {
        this.setUpdatedAt(updatedAt);
        return this;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }

    public Integer getReadingTime() {
        return this.readingTime;
    }

    public Article readingTime(Integer readingTime) {
        this.setReadingTime(readingTime);
        return this;
    }

    public void setReadingTime(Integer readingTime) {
        this.readingTime = readingTime;
    }

    public String getSeoTitle() {
        return this.seoTitle;
    }

    public Article seoTitle(String seoTitle) {
        this.setSeoTitle(seoTitle);
        return this;
    }

    public void setSeoTitle(String seoTitle) {
        this.seoTitle = seoTitle;
    }

    public String getSeoDescription() {
        return this.seoDescription;
    }

    public Article seoDescription(String seoDescription) {
        this.setSeoDescription(seoDescription);
        return this;
    }

    public void setSeoDescription(String seoDescription) {
        this.seoDescription = seoDescription;
    }

    public Category getCategory() {
        return this.category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Article category(Category category) {
        this.setCategory(category);
        return this;
    }

    public Set<Tag> getTagses() {
        return this.tagses;
    }

    public void setTagses(Set<Tag> tags) {
        this.tagses = tags;
    }

    public Article tagses(Set<Tag> tags) {
        this.setTagses(tags);
        return this;
    }

    public Article addTags(Tag tag) {
        this.tagses.add(tag);
        return this;
    }

    public Article removeTags(Tag tag) {
        this.tagses.remove(tag);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Article)) {
            return false;
        }
        return getId() != null && getId().equals(((Article) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Article{" +
            "id=" + getId() +
            ", title='" + getTitle() + "'" +
            ", slug='" + getSlug() + "'" +
            ", excerpt='" + getExcerpt() + "'" +
            ", contentMd='" + getContentMd() + "'" +
            ", contentHtml='" + getContentHtml() + "'" +
            ", renderVersion=" + getRenderVersion() +
            ", coverPath='" + getCoverPath() + "'" +
            ", status='" + getStatus() + "'" +
            ", publishedAt='" + getPublishedAt() + "'" +
            ", updatedAt='" + getUpdatedAt() + "'" +
            ", readingTime=" + getReadingTime() +
            ", seoTitle='" + getSeoTitle() + "'" +
            ", seoDescription='" + getSeoDescription() + "'" +
            "}";
    }
}
