package com.devalgas.web.rest;

import com.devalgas.domain.Technology;
import com.devalgas.repository.TechnologyRepository;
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
 * REST controller for managing {@link com.devalgas.domain.Technology}.
 */
@RestController
@RequestMapping("/api/technologies")
@Transactional(rollbackFor = Exception.class)
public class TechnologyResource {

    private static final Logger LOG = LoggerFactory.getLogger(TechnologyResource.class);

    private static final String ENTITY_NAME = "technology";

    @Value("${jhipster.clientApp.name:blogDevalgas}")
    private String applicationName;

    private final TechnologyRepository technologyRepository;

    public TechnologyResource(TechnologyRepository technologyRepository) {
        this.technologyRepository = technologyRepository;
    }

    /**
     * {@code POST  /technologies} : Create a new technology.
     *
     * @param technology the technology to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new technology, or with status {@code 400 (Bad Request)} if the technology already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Technology> createTechnology(@Valid @RequestBody Technology technology) throws URISyntaxException {
        LOG.debug("REST request to save Technology : {}", technology);
        if (technology.getId() != null) {
            throw new BadRequestAlertException("A new technology cannot already have an ID", ENTITY_NAME, "idexists");
        }
        technology = technologyRepository.save(technology);
        return ResponseEntity.created(new URI("/api/technologies/" + technology.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, technology.getId().toString()))
            .body(technology);
    }

    /**
     * {@code PUT  /technologies/:id} : Updates an existing technology.
     *
     * @param id the id of the technology to save.
     * @param technology the technology to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated technology,
     * or with status {@code 400 (Bad Request)} if the technology is not valid,
     * or with status {@code 500 (Internal Server Error)} if the technology couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Technology> updateTechnology(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody Technology technology
    ) throws URISyntaxException {
        LOG.debug("REST request to update Technology : {}, {}", id, technology);
        if (technology.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, technology.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!technologyRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        technology = technologyRepository.save(technology);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, technology.getId().toString()))
            .body(technology);
    }

    /**
     * {@code PATCH  /technologies/:id} : Partial updates given fields of an existing technology, field will ignore if it is null
     *
     * @param id the id of the technology to save.
     * @param technology the technology to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated technology,
     * or with status {@code 400 (Bad Request)} if the technology is not valid,
     * or with status {@code 404 (Not Found)} if the technology is not found,
     * or with status {@code 500 (Internal Server Error)} if the technology couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Technology> partialUpdateTechnology(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Technology technology
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update Technology : {}, {}", id, technology);
        if (technology.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, technology.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!technologyRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Technology> result = technologyRepository
            .findById(technology.getId())
            .map(existingTechnology -> {
                updateIfPresent(existingTechnology::setName, technology.getName());
                updateIfPresent(existingTechnology::setCategory, technology.getCategory());
                updateIfPresent(existingTechnology::setLogoPath, technology.getLogoPath());
                updateIfPresent(existingTechnology::setWebsiteUrl, technology.getWebsiteUrl());
                updateIfPresent(existingTechnology::setDisplayOrder, technology.getDisplayOrder());
                updateIfPresent(existingTechnology::setActive, technology.getActive());

                return existingTechnology;
            })
            .map(technologyRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, technology.getId().toString())
        );
    }

    /**
     * {@code GET  /technologies} : get all the Technologies.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Technologies in body.
     */
    @GetMapping("")
    public List<Technology> getAllTechnologies() {
        LOG.debug("REST request to get all Technologies");
        return technologyRepository.findAll();
    }

    /**
     * {@code GET  /technologies/:id} : get the "id" technology.
     *
     * @param id the id of the technology to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the technology, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Technology> getTechnology(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Technology : {}", id);
        Optional<Technology> technology = technologyRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(technology);
    }

    /**
     * {@code DELETE  /technologies/:id} : delete the "id" technology.
     *
     * @param id the id of the technology to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTechnology(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Technology : {}", id);
        technologyRepository.deleteById(id);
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
