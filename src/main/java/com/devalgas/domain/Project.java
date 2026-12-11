package com.devalgas.domain;

import com.devalgas.domain.enumeration.ProjectStatus;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/**
 * ============================================================
 * PORTFOLIO - PROJECTS
 * context / solution / results fusionnés en contentMd :
 * sections en titres H2. contentHtml est le rendu assaini.
 * ============================================================
 */
@Schema(
    description = "============================================================\nPORTFOLIO - PROJECTS\ncontext / solution / results fusionnés en contentMd :\nsections en titres H2. contentHtml est le rendu assaini.\n============================================================"
)
@Entity
@Table(name = "project")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Project implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Size(max = 180)
    @Column(name = "title", length = 180, nullable = false)
    private String title;

    @NotNull
    @Size(max = 200)
    @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$")
    @Column(name = "slug", length = 200, nullable = false, unique = true)
    private String slug;

    @NotNull
    @Size(max = 500)
    @Column(name = "summary", length = 500, nullable = false)
    private String summary;

    @JdbcTypeCode(SqlTypes.LONGVARCHAR)
    @Column(name = "content_md")
    private String contentMd;

    @JdbcTypeCode(SqlTypes.LONGVARCHAR)
    @Column(name = "content_html")
    private String contentHtml;

    @Size(max = 500)
    @Column(name = "cover_path", length = 500)
    private String coverPath;

    @Size(max = 500)
    @Pattern(regexp = "^https:\\/\\/.+")
    @Column(name = "demo_url", length = 500)
    private String demoUrl;

    @Size(max = 500)
    @Pattern(regexp = "^https:\\/\\/.+")
    @Column(name = "source_code_url", length = 500)
    private String sourceCodeUrl;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private ProjectStatus status;

    @NotNull
    @Column(name = "featured", nullable = false)
    private Boolean featured;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Min(value = 0)
    @Column(name = "display_order")
    private Integer displayOrder;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_project__technologies",
        joinColumns = @JoinColumn(name = "project_id"),
        inverseJoinColumns = @JoinColumn(name = "technologies_id")
    )
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "projectses" }, allowSetters = true)
    private Set<Technology> technologieses = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Project id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return this.title;
    }

    public Project title(String title) {
        this.setTitle(title);
        return this;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSlug() {
        return this.slug;
    }

    public Project slug(String slug) {
        this.setSlug(slug);
        return this;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getSummary() {
        return this.summary;
    }

    public Project summary(String summary) {
        this.setSummary(summary);
        return this;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getContentMd() {
        return this.contentMd;
    }

    public Project contentMd(String contentMd) {
        this.setContentMd(contentMd);
        return this;
    }

    public void setContentMd(String contentMd) {
        this.contentMd = contentMd;
    }

    public String getContentHtml() {
        return this.contentHtml;
    }

    public Project contentHtml(String contentHtml) {
        this.setContentHtml(contentHtml);
        return this;
    }

    public void setContentHtml(String contentHtml) {
        this.contentHtml = contentHtml;
    }

    public String getCoverPath() {
        return this.coverPath;
    }

    public Project coverPath(String coverPath) {
        this.setCoverPath(coverPath);
        return this;
    }

    public void setCoverPath(String coverPath) {
        this.coverPath = coverPath;
    }

    public String getDemoUrl() {
        return this.demoUrl;
    }

    public Project demoUrl(String demoUrl) {
        this.setDemoUrl(demoUrl);
        return this;
    }

    public void setDemoUrl(String demoUrl) {
        this.demoUrl = demoUrl;
    }

    public String getSourceCodeUrl() {
        return this.sourceCodeUrl;
    }

    public Project sourceCodeUrl(String sourceCodeUrl) {
        this.setSourceCodeUrl(sourceCodeUrl);
        return this;
    }

    public void setSourceCodeUrl(String sourceCodeUrl) {
        this.sourceCodeUrl = sourceCodeUrl;
    }

    public ProjectStatus getStatus() {
        return this.status;
    }

    public Project status(ProjectStatus status) {
        this.setStatus(status);
        return this;
    }

    public void setStatus(ProjectStatus status) {
        this.status = status;
    }

    public Boolean getFeatured() {
        return this.featured;
    }

    public Project featured(Boolean featured) {
        this.setFeatured(featured);
        return this;
    }

    public void setFeatured(Boolean featured) {
        this.featured = featured;
    }

    public LocalDate getStartDate() {
        return this.startDate;
    }

    public Project startDate(LocalDate startDate) {
        this.setStartDate(startDate);
        return this;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return this.endDate;
    }

    public Project endDate(LocalDate endDate) {
        this.setEndDate(endDate);
        return this;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public Integer getDisplayOrder() {
        return this.displayOrder;
    }

    public Project displayOrder(Integer displayOrder) {
        this.setDisplayOrder(displayOrder);
        return this;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Set<Technology> getTechnologieses() {
        return this.technologieses;
    }

    public void setTechnologieses(Set<Technology> technologies) {
        this.technologieses = technologies;
    }

    public Project technologieses(Set<Technology> technologies) {
        this.setTechnologieses(technologies);
        return this;
    }

    public Project addTechnologies(Technology technology) {
        this.technologieses.add(technology);
        return this;
    }

    public Project removeTechnologies(Technology technology) {
        this.technologieses.remove(technology);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Project)) {
            return false;
        }
        return getId() != null && getId().equals(((Project) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Project{" +
            "id=" + getId() +
            ", title='" + getTitle() + "'" +
            ", slug='" + getSlug() + "'" +
            ", summary='" + getSummary() + "'" +
            ", contentMd='" + getContentMd() + "'" +
            ", contentHtml='" + getContentHtml() + "'" +
            ", coverPath='" + getCoverPath() + "'" +
            ", demoUrl='" + getDemoUrl() + "'" +
            ", sourceCodeUrl='" + getSourceCodeUrl() + "'" +
            ", status='" + getStatus() + "'" +
            ", featured='" + getFeatured() + "'" +
            ", startDate='" + getStartDate() + "'" +
            ", endDate='" + getEndDate() + "'" +
            ", displayOrder=" + getDisplayOrder() +
            "}";
    }
}
