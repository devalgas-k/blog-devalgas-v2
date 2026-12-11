package com.devalgas.domain;

import com.devalgas.domain.enumeration.TechnologyCategory;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * ============================================================
 * PORTFOLIO - TECHNOLOGIES
 * logoUrl devient logoPath : chemin dans le bucket \"media\",
 * et non plus une URL externe.
 * ============================================================
 */
@Schema(
    description = "============================================================\nPORTFOLIO - TECHNOLOGIES\nlogoUrl devient logoPath : chemin dans le bucket \"media\",\net non plus une URL externe.\n============================================================"
)
@Entity
@Table(name = "technology")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Technology implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Size(min = 2, max = 100)
    @Column(name = "name", length = 100, nullable = false, unique = true)
    private String name;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "category", nullable = false)
    private TechnologyCategory category;

    @Size(max = 500)
    @Column(name = "logo_path", length = 500)
    private String logoPath;

    @Size(max = 500)
    @Pattern(regexp = "^https:\\/\\/.+")
    @Column(name = "website_url", length = 500)
    private String websiteUrl;

    @Min(value = 0)
    @Column(name = "display_order")
    private Integer displayOrder;

    @NotNull
    @Column(name = "active", nullable = false)
    private Boolean active;

    @ManyToMany(fetch = FetchType.LAZY, mappedBy = "technologieses")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "technologieses" }, allowSetters = true)
    private Set<Project> projectses = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Technology id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return this.name;
    }

    public Technology name(String name) {
        this.setName(name);
        return this;
    }

    public void setName(String name) {
        this.name = name;
    }

    public TechnologyCategory getCategory() {
        return this.category;
    }

    public Technology category(TechnologyCategory category) {
        this.setCategory(category);
        return this;
    }

    public void setCategory(TechnologyCategory category) {
        this.category = category;
    }

    public String getLogoPath() {
        return this.logoPath;
    }

    public Technology logoPath(String logoPath) {
        this.setLogoPath(logoPath);
        return this;
    }

    public void setLogoPath(String logoPath) {
        this.logoPath = logoPath;
    }

    public String getWebsiteUrl() {
        return this.websiteUrl;
    }

    public Technology websiteUrl(String websiteUrl) {
        this.setWebsiteUrl(websiteUrl);
        return this;
    }

    public void setWebsiteUrl(String websiteUrl) {
        this.websiteUrl = websiteUrl;
    }

    public Integer getDisplayOrder() {
        return this.displayOrder;
    }

    public Technology displayOrder(Integer displayOrder) {
        this.setDisplayOrder(displayOrder);
        return this;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Boolean getActive() {
        return this.active;
    }

    public Technology active(Boolean active) {
        this.setActive(active);
        return this;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public Set<Project> getProjectses() {
        return this.projectses;
    }

    public void setProjectses(Set<Project> projects) {
        if (this.projectses != null) {
            this.projectses.forEach(i -> i.removeTechnologies(this));
        }
        if (projects != null) {
            projects.forEach(i -> i.addTechnologies(this));
        }
        this.projectses = projects;
    }

    public Technology projectses(Set<Project> projects) {
        this.setProjectses(projects);
        return this;
    }

    public Technology addProjects(Project project) {
        this.projectses.add(project);
        project.getTechnologieses().add(this);
        return this;
    }

    public Technology removeProjects(Project project) {
        this.projectses.remove(project);
        project.getTechnologieses().remove(this);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Technology)) {
            return false;
        }
        return getId() != null && getId().equals(((Technology) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Technology{" +
            "id=" + getId() +
            ", name='" + getName() + "'" +
            ", category='" + getCategory() + "'" +
            ", logoPath='" + getLogoPath() + "'" +
            ", websiteUrl='" + getWebsiteUrl() + "'" +
            ", displayOrder=" + getDisplayOrder() +
            ", active='" + getActive() + "'" +
            "}";
    }
}
