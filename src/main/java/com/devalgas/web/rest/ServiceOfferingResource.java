package com.devalgas.web.rest;

import com.devalgas.domain.ServiceOffering;
import com.devalgas.repository.ServiceOfferingRepository;
import com.devalgas.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.function.Consumer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link com.devalgas.domain.ServiceOffering}.
 */
@RestController
@RequestMapping("/api/service-offerings")
@Transactional(rollbackFor = Exception.class)
public class ServiceOfferingResource {

    private static final Logger LOG = LoggerFactory.getLogger(ServiceOfferingResource.class);

    private static final String ENTITY_NAME = "serviceOffering";

    @Value("${jhipster.clientApp.name:blogDevalgas}")
    private String applicationName;

    private final ServiceOfferingRepository serviceOfferingRepository;

    public ServiceOfferingResource(ServiceOfferingRepository serviceOfferingRepository) {
        this.serviceOfferingRepository = serviceOfferingRepository;
    }

    /**
     * {@code POST  /service-offerings} : Create a new serviceOffering.
     *
     * @param serviceOffering the serviceOffering to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new serviceOffering, or with status {@code 400 (Bad Request)} if the serviceOffering already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<ServiceOffering> createServiceOffering(@Valid @RequestBody ServiceOffering serviceOffering)
        throws URISyntaxException {
        LOG.debug("REST request to save ServiceOffering : {}", serviceOffering);
        if (serviceOffering.getId() != null) {
            throw new BadRequestAlertException("A new serviceOffering cannot already have an ID", ENTITY_NAME, "idexists");
        }
        serviceOffering = serviceOfferingRepository.save(serviceOffering);
        return ResponseEntity.created(new URI("/api/service-offerings/" + serviceOffering.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, serviceOffering.getId().toString()))
            .body(serviceOffering);
    }

    /**
     * {@code PUT  /service-offerings/:id} : Updates an existing serviceOffering.
     *
     * @param id the id of the serviceOffering to save.
     * @param serviceOffering the serviceOffering to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated serviceOffering,
     * or with status {@code 400 (Bad Request)} if the serviceOffering is not valid,
     * or with status {@code 500 (Internal Server Error)} if the serviceOffering couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<ServiceOffering> updateServiceOffering(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody ServiceOffering serviceOffering
    ) throws URISyntaxException {
        LOG.debug("REST request to update ServiceOffering : {}, {}", id, serviceOffering);
        if (serviceOffering.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, serviceOffering.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!serviceOfferingRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        serviceOffering = serviceOfferingRepository.save(serviceOffering);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, serviceOffering.getId().toString()))
            .body(serviceOffering);
    }

    /**
     * {@code PATCH  /service-offerings/:id} : Partial updates given fields of an existing serviceOffering, field will ignore if it is null
     *
     * @param id the id of the serviceOffering to save.
     * @param serviceOffering the serviceOffering to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated serviceOffering,
     * or with status {@code 400 (Bad Request)} if the serviceOffering is not valid,
     * or with status {@code 404 (Not Found)} if the serviceOffering is not found,
     * or with status {@code 500 (Internal Server Error)} if the serviceOffering couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<ServiceOffering> partialUpdateServiceOffering(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody ServiceOffering serviceOffering
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update ServiceOffering : {}, {}", id, serviceOffering);
        if (serviceOffering.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, serviceOffering.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!serviceOfferingRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<ServiceOffering> result = serviceOfferingRepository
            .findById(serviceOffering.getId())
            .map(existingServiceOffering -> {
                updateIfPresent(existingServiceOffering::setTitle, serviceOffering.getTitle());
                updateIfPresent(existingServiceOffering::setSlug, serviceOffering.getSlug());
                updateIfPresent(existingServiceOffering::setType, serviceOffering.getType());
                updateIfPresent(existingServiceOffering::setDescription, serviceOffering.getDescription());
                updateIfPresent(existingServiceOffering::setPriceFrom, serviceOffering.getPriceFrom());
                updateIfPresent(existingServiceOffering::setCurrency, serviceOffering.getCurrency());
                updateIfPresent(existingServiceOffering::setPriceLabel, serviceOffering.getPriceLabel());
                updateIfPresent(existingServiceOffering::setDisplayOrder, serviceOffering.getDisplayOrder());
                updateIfPresent(existingServiceOffering::setActive, serviceOffering.getActive());

                return existingServiceOffering;
            })
            .map(serviceOfferingRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, serviceOffering.getId().toString())
        );
    }

    /**
     * {@code GET  /service-offerings} : get all the Service Offerings.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Service Offerings in body.
     */
    @GetMapping("")
    public List<ServiceOffering> getAllServiceOfferings() {
        LOG.debug("REST request to get all ServiceOfferings");
        return serviceOfferingRepository.findAll();
    }

    /**
     * {@code GET  /service-offerings/:id} : get the "id" serviceOffering.
     *
     * @param id the id of the serviceOffering to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the serviceOffering, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ServiceOffering> getServiceOffering(@PathVariable("id") Long id) {
        LOG.debug("REST request to get ServiceOffering : {}", id);
        Optional<ServiceOffering> serviceOffering = serviceOfferingRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(serviceOffering);
    }

    /**
     * {@code DELETE  /service-offerings/:id} : delete the "id" serviceOffering.
     *
     * @param id the id of the serviceOffering to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteServiceOffering(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete ServiceOffering : {}", id);
        serviceOfferingRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, true, ENTITY_NAME, id.toString()))
            .build();
    }

    private <T> void updateIfPresent(Consumer<T> setter, T value) {
        if (value != null) {
            setter.accept(value);
        }
    }
}
