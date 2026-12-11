package com.devalgas.web.rest;

import com.devalgas.domain.CookieConsent;
import com.devalgas.repository.CookieConsentRepository;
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
 * REST controller for managing {@link com.devalgas.domain.CookieConsent}.
 */
@RestController
@RequestMapping("/api/cookie-consents")
@Transactional(rollbackFor = Exception.class)
public class CookieConsentResource {

    private static final Logger LOG = LoggerFactory.getLogger(CookieConsentResource.class);

    private static final String ENTITY_NAME = "cookieConsent";

    @Value("${jhipster.clientApp.name:blogDevalgas}")
    private String applicationName;

    private final CookieConsentRepository cookieConsentRepository;

    public CookieConsentResource(CookieConsentRepository cookieConsentRepository) {
        this.cookieConsentRepository = cookieConsentRepository;
    }

    /**
     * {@code POST  /cookie-consents} : Create a new cookieConsent.
     *
     * @param cookieConsent the cookieConsent to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new cookieConsent, or with status {@code 400 (Bad Request)} if the cookieConsent already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<CookieConsent> createCookieConsent(@Valid @RequestBody CookieConsent cookieConsent) throws URISyntaxException {
        LOG.debug("REST request to save CookieConsent : {}", cookieConsent);
        if (cookieConsent.getId() != null) {
            throw new BadRequestAlertException("A new cookieConsent cannot already have an ID", ENTITY_NAME, "idexists");
        }
        cookieConsent = cookieConsentRepository.save(cookieConsent);
        return ResponseEntity.created(new URI("/api/cookie-consents/" + cookieConsent.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, cookieConsent.getId().toString()))
            .body(cookieConsent);
    }

    /**
     * {@code PUT  /cookie-consents/:id} : Updates an existing cookieConsent.
     *
     * @param id the id of the cookieConsent to save.
     * @param cookieConsent the cookieConsent to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated cookieConsent,
     * or with status {@code 400 (Bad Request)} if the cookieConsent is not valid,
     * or with status {@code 500 (Internal Server Error)} if the cookieConsent couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<CookieConsent> updateCookieConsent(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody CookieConsent cookieConsent
    ) throws URISyntaxException {
        LOG.debug("REST request to update CookieConsent : {}, {}", id, cookieConsent);
        if (cookieConsent.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, cookieConsent.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!cookieConsentRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        cookieConsent = cookieConsentRepository.save(cookieConsent);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, cookieConsent.getId().toString()))
            .body(cookieConsent);
    }

    /**
     * {@code PATCH  /cookie-consents/:id} : Partial updates given fields of an existing cookieConsent, field will ignore if it is null
     *
     * @param id the id of the cookieConsent to save.
     * @param cookieConsent the cookieConsent to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated cookieConsent,
     * or with status {@code 400 (Bad Request)} if the cookieConsent is not valid,
     * or with status {@code 404 (Not Found)} if the cookieConsent is not found,
     * or with status {@code 500 (Internal Server Error)} if the cookieConsent couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<CookieConsent> partialUpdateCookieConsent(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody CookieConsent cookieConsent
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update CookieConsent : {}, {}", id, cookieConsent);
        if (cookieConsent.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, cookieConsent.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!cookieConsentRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<CookieConsent> result = cookieConsentRepository
            .findById(cookieConsent.getId())
            .map(existingCookieConsent -> {
                updateIfPresent(existingCookieConsent::setVisitorKey, cookieConsent.getVisitorKey());
                updateIfPresent(existingCookieConsent::setPolicyVersion, cookieConsent.getPolicyVersion());
                updateIfPresent(existingCookieConsent::setAnalytics, cookieConsent.getAnalytics());
                updateIfPresent(existingCookieConsent::setAction, cookieConsent.getAction());
                updateIfPresent(existingCookieConsent::setConsentAt, cookieConsent.getConsentAt());
                updateIfPresent(existingCookieConsent::setWithdrawnAt, cookieConsent.getWithdrawnAt());

                return existingCookieConsent;
            })
            .map(cookieConsentRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, cookieConsent.getId().toString())
        );
    }

    /**
     * {@code GET  /cookie-consents} : get all the Cookie Consents.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Cookie Consents in body.
     */
    @GetMapping("")
    public List<CookieConsent> getAllCookieConsents() {
        LOG.debug("REST request to get all CookieConsents");
        return cookieConsentRepository.findAll();
    }

    /**
     * {@code GET  /cookie-consents/:id} : get the "id" cookieConsent.
     *
     * @param id the id of the cookieConsent to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the cookieConsent, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<CookieConsent> getCookieConsent(@PathVariable("id") Long id) {
        LOG.debug("REST request to get CookieConsent : {}", id);
        Optional<CookieConsent> cookieConsent = cookieConsentRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(cookieConsent);
    }

    /**
     * {@code DELETE  /cookie-consents/:id} : delete the "id" cookieConsent.
     *
     * @param id the id of the cookieConsent to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCookieConsent(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete CookieConsent : {}", id);
        cookieConsentRepository.deleteById(id);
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
