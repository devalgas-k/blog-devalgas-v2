package com.devalgas.web.rest;

import com.devalgas.domain.Expertise;
import com.devalgas.repository.ExpertiseRepository;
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
 * REST controller for managing {@link com.devalgas.domain.Expertise}.
 */
@RestController
@RequestMapping("/api/expertise")
@Transactional(rollbackFor = Exception.class)
public class ExpertiseResource {

    private static final Logger LOG = LoggerFactory.getLogger(ExpertiseResource.class);

    private static final String ENTITY_NAME = "expertise";

    @Value("${jhipster.clientApp.name:blogDevalgas}")
    private String applicationName;

    private final ExpertiseRepository expertiseRepository;

    public ExpertiseResource(ExpertiseRepository expertiseRepository) {
        this.expertiseRepository = expertiseRepository;
    }

    /**
     * {@code POST  /expertise} : Create a new expertise.
     *
     * @param expertise the expertise to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new expertise, or with status {@code 400 (Bad Request)} if the expertise already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Expertise> createExpertise(@Valid @RequestBody Expertise expertise) throws URISyntaxException {
        LOG.debug("REST request to save Expertise : {}", expertise);
        if (expertise.getId() != null) {
            throw new BadRequestAlertException("A new expertise cannot already have an ID", ENTITY_NAME, "idexists");
        }
        expertise = expertiseRepository.save(expertise);
        return ResponseEntity.created(new URI("/api/expertise/" + expertise.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, expertise.getId().toString()))
            .body(expertise);
    }

    /**
     * {@code PUT  /expertise/:id} : Updates an existing expertise.
     *
     * @param id the id of the expertise to save.
     * @param expertise the expertise to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated expertise,
     * or with status {@code 400 (Bad Request)} if the expertise is not valid,
     * or with status {@code 500 (Internal Server Error)} if the expertise couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Expertise> updateExpertise(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody Expertise expertise
    ) throws URISyntaxException {
        LOG.debug("REST request to update Expertise : {}, {}", id, expertise);
        if (expertise.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, expertise.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!expertiseRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        expertise = expertiseRepository.save(expertise);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, expertise.getId().toString()))
            .body(expertise);
    }

    /**
     * {@code PATCH  /expertise/:id} : Partial updates given fields of an existing expertise, field will ignore if it is null
     *
     * @param id the id of the expertise to save.
     * @param expertise the expertise to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated expertise,
     * or with status {@code 400 (Bad Request)} if the expertise is not valid,
     * or with status {@code 404 (Not Found)} if the expertise is not found,
     * or with status {@code 500 (Internal Server Error)} if the expertise couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Expertise> partialUpdateExpertise(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Expertise expertise
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update Expertise : {}, {}", id, expertise);
        if (expertise.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, expertise.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!expertiseRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Expertise> result = expertiseRepository
            .findById(expertise.getId())
            .map(existingExpertise -> {
                updateIfPresent(existingExpertise::setTitle, expertise.getTitle());
                updateIfPresent(existingExpertise::setSlug, expertise.getSlug());
                updateIfPresent(existingExpertise::setDescription, expertise.getDescription());
                updateIfPresent(existingExpertise::setIcon, expertise.getIcon());
                updateIfPresent(existingExpertise::setDisplayOrder, expertise.getDisplayOrder());
                updateIfPresent(existingExpertise::setActive, expertise.getActive());

                return existingExpertise;
            })
            .map(expertiseRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, expertise.getId().toString())
        );
    }

    /**
     * {@code GET  /expertise} : get all the Expertise.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Expertise in body.
     */
    @GetMapping("")
    public List<Expertise> getAllExpertises() {
        LOG.debug("REST request to get all Expertises");
        return expertiseRepository.findAll();
    }

    /**
     * {@code GET  /expertise/:id} : get the "id" expertise.
     *
     * @param id the id of the expertise to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the expertise, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Expertise> getExpertise(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Expertise : {}", id);
        Optional<Expertise> expertise = expertiseRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(expertise);
    }

    /**
     * {@code DELETE  /expertise/:id} : delete the "id" expertise.
     *
     * @param id the id of the expertise to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpertise(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Expertise : {}", id);
        expertiseRepository.deleteById(id);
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
