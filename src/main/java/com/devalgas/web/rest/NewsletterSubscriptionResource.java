package com.devalgas.web.rest;

import com.devalgas.domain.NewsletterSubscription;
import com.devalgas.repository.NewsletterSubscriptionRepository;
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
 * REST controller for managing {@link com.devalgas.domain.NewsletterSubscription}.
 */
@RestController
@RequestMapping("/api/newsletter-subscriptions")
@Transactional(rollbackFor = Exception.class)
public class NewsletterSubscriptionResource {

    private static final Logger LOG = LoggerFactory.getLogger(NewsletterSubscriptionResource.class);

    private static final String ENTITY_NAME = "newsletterSubscription";

    @Value("${jhipster.clientApp.name:blogDevalgas}")
    private String applicationName;

    private final NewsletterSubscriptionRepository newsletterSubscriptionRepository;

    public NewsletterSubscriptionResource(NewsletterSubscriptionRepository newsletterSubscriptionRepository) {
        this.newsletterSubscriptionRepository = newsletterSubscriptionRepository;
    }

    /**
     * {@code POST  /newsletter-subscriptions} : Create a new newsletterSubscription.
     *
     * @param newsletterSubscription the newsletterSubscription to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new newsletterSubscription, or with status {@code 400 (Bad Request)} if the newsletterSubscription already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<NewsletterSubscription> createNewsletterSubscription(
        @Valid @RequestBody NewsletterSubscription newsletterSubscription
    ) throws URISyntaxException {
        LOG.debug("REST request to save NewsletterSubscription : {}", newsletterSubscription);
        if (newsletterSubscription.getId() != null) {
            throw new BadRequestAlertException("A new newsletterSubscription cannot already have an ID", ENTITY_NAME, "idexists");
        }
        newsletterSubscription = newsletterSubscriptionRepository.save(newsletterSubscription);
        return ResponseEntity.created(new URI("/api/newsletter-subscriptions/" + newsletterSubscription.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, newsletterSubscription.getId().toString()))
            .body(newsletterSubscription);
    }

    /**
     * {@code PUT  /newsletter-subscriptions/:id} : Updates an existing newsletterSubscription.
     *
     * @param id the id of the newsletterSubscription to save.
     * @param newsletterSubscription the newsletterSubscription to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated newsletterSubscription,
     * or with status {@code 400 (Bad Request)} if the newsletterSubscription is not valid,
     * or with status {@code 500 (Internal Server Error)} if the newsletterSubscription couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<NewsletterSubscription> updateNewsletterSubscription(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody NewsletterSubscription newsletterSubscription
    ) throws URISyntaxException {
        LOG.debug("REST request to update NewsletterSubscription : {}, {}", id, newsletterSubscription);
        if (newsletterSubscription.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, newsletterSubscription.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!newsletterSubscriptionRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        newsletterSubscription = newsletterSubscriptionRepository.save(newsletterSubscription);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, newsletterSubscription.getId().toString()))
            .body(newsletterSubscription);
    }

    /**
     * {@code PATCH  /newsletter-subscriptions/:id} : Partial updates given fields of an existing newsletterSubscription, field will ignore if it is null
     *
     * @param id the id of the newsletterSubscription to save.
     * @param newsletterSubscription the newsletterSubscription to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated newsletterSubscription,
     * or with status {@code 400 (Bad Request)} if the newsletterSubscription is not valid,
     * or with status {@code 404 (Not Found)} if the newsletterSubscription is not found,
     * or with status {@code 500 (Internal Server Error)} if the newsletterSubscription couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<NewsletterSubscription> partialUpdateNewsletterSubscription(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody NewsletterSubscription newsletterSubscription
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update NewsletterSubscription : {}, {}", id, newsletterSubscription);
        if (newsletterSubscription.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, newsletterSubscription.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!newsletterSubscriptionRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<NewsletterSubscription> result = newsletterSubscriptionRepository
            .findById(newsletterSubscription.getId())
            .map(existingNewsletterSubscription -> {
                updateIfPresent(existingNewsletterSubscription::setEmail, newsletterSubscription.getEmail());
                updateIfPresent(existingNewsletterSubscription::setConsent, newsletterSubscription.getConsent());
                updateIfPresent(existingNewsletterSubscription::setConsentAt, newsletterSubscription.getConsentAt());
                updateIfPresent(existingNewsletterSubscription::setStatus, newsletterSubscription.getStatus());
                updateIfPresent(existingNewsletterSubscription::setConfirmationToken, newsletterSubscription.getConfirmationToken());
                updateIfPresent(existingNewsletterSubscription::setUnsubscribeToken, newsletterSubscription.getUnsubscribeToken());
                updateIfPresent(existingNewsletterSubscription::setCreatedAt, newsletterSubscription.getCreatedAt());
                updateIfPresent(existingNewsletterSubscription::setConfirmedAt, newsletterSubscription.getConfirmedAt());
                updateIfPresent(existingNewsletterSubscription::setUnsubscribedAt, newsletterSubscription.getUnsubscribedAt());

                return existingNewsletterSubscription;
            })
            .map(newsletterSubscriptionRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, newsletterSubscription.getId().toString())
        );
    }

    /**
     * {@code GET  /newsletter-subscriptions} : get all the Newsletter Subscriptions.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Newsletter Subscriptions in body.
     */
    @GetMapping("")
    public List<NewsletterSubscription> getAllNewsletterSubscriptions() {
        LOG.debug("REST request to get all NewsletterSubscriptions");
        return newsletterSubscriptionRepository.findAll();
    }

    /**
     * {@code GET  /newsletter-subscriptions/:id} : get the "id" newsletterSubscription.
     *
     * @param id the id of the newsletterSubscription to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the newsletterSubscription, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<NewsletterSubscription> getNewsletterSubscription(@PathVariable("id") Long id) {
        LOG.debug("REST request to get NewsletterSubscription : {}", id);
        Optional<NewsletterSubscription> newsletterSubscription = newsletterSubscriptionRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(newsletterSubscription);
    }

    /**
     * {@code DELETE  /newsletter-subscriptions/:id} : delete the "id" newsletterSubscription.
     *
     * @param id the id of the newsletterSubscription to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNewsletterSubscription(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete NewsletterSubscription : {}", id);
        newsletterSubscriptionRepository.deleteById(id);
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
