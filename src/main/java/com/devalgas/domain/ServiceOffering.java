package com.devalgas.domain;

import com.devalgas.domain.enumeration.ServiceType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serial;
import java.io.Serializable;
import java.math.BigDecimal;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/**
 * ============================================================
 * PORTFOLIO - SERVICES
 * ============================================================
 */
@Schema(
    description = "============================================================\nPORTFOLIO - SERVICES\n============================================================"
)
@Entity
@Table(name = "service_offering")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class ServiceOffering implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Size(max = 150)
    @Column(name = "title", length = 150, nullable = false)
    private String title;

    @NotNull
    @Size(max = 180)
    @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$")
    @Column(name = "slug", length = 180, nullable = false, unique = true)
    private String slug;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false)
    private ServiceType type;

    @JdbcTypeCode(SqlTypes.LONGVARCHAR)
    @Column(name = "description", nullable = false)
    private String description;

    @DecimalMin(value = "0")
    @Column(name = "price_from", precision = 21, scale = 2)
    private BigDecimal priceFrom;

    @Pattern(regexp = "^[A-Z]{3}$")
    @Column(name = "currency")
    private String currency;

    @Size(max = 150)
    @Column(name = "price_label", length = 150)
    private String priceLabel;

    @Min(value = 0)
    @Column(name = "display_order")
    private Integer displayOrder;

    @NotNull
    @Column(name = "active", nullable = false)
    private Boolean active;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public ServiceOffering id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return this.title;
    }

    public ServiceOffering title(String title) {
        this.setTitle(title);
        return this;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSlug() {
        return this.slug;
    }

    public ServiceOffering slug(String slug) {
        this.setSlug(slug);
        return this;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public ServiceType getType() {
        return this.type;
    }

    public ServiceOffering type(ServiceType type) {
        this.setType(type);
        return this;
    }

    public void setType(ServiceType type) {
        this.type = type;
    }

    public String getDescription() {
        return this.description;
    }

    public ServiceOffering description(String description) {
        this.setDescription(description);
        return this;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getPriceFrom() {
        return this.priceFrom;
    }

    public ServiceOffering priceFrom(BigDecimal priceFrom) {
        this.setPriceFrom(priceFrom);
        return this;
    }

    public void setPriceFrom(BigDecimal priceFrom) {
        this.priceFrom = priceFrom;
    }

    public String getCurrency() {
        return this.currency;
    }

    public ServiceOffering currency(String currency) {
        this.setCurrency(currency);
        return this;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public String getPriceLabel() {
        return this.priceLabel;
    }

    public ServiceOffering priceLabel(String priceLabel) {
        this.setPriceLabel(priceLabel);
        return this;
    }

    public void setPriceLabel(String priceLabel) {
        this.priceLabel = priceLabel;
    }

    public Integer getDisplayOrder() {
        return this.displayOrder;
    }

    public ServiceOffering displayOrder(Integer displayOrder) {
        this.setDisplayOrder(displayOrder);
        return this;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Boolean getActive() {
        return this.active;
    }

    public ServiceOffering active(Boolean active) {
        this.setActive(active);
        return this;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof ServiceOffering)) {
            return false;
        }
        return getId() != null && getId().equals(((ServiceOffering) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "ServiceOffering{" +
            "id=" + getId() +
            ", title='" + getTitle() + "'" +
            ", slug='" + getSlug() + "'" +
            ", type='" + getType() + "'" +
            ", description='" + getDescription() + "'" +
            ", priceFrom=" + getPriceFrom() +
            ", currency='" + getCurrency() + "'" +
            ", priceLabel='" + getPriceLabel() + "'" +
            ", displayOrder=" + getDisplayOrder() +
            ", active='" + getActive() + "'" +
            "}";
    }
}
