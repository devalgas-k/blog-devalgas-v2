package com.devalgas.web.rest;

import com.devalgas.domain.ContactMessage;
import com.devalgas.repository.ContactMessageRepository;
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
 * REST controller for managing {@link com.devalgas.domain.ContactMessage}.
 */
@RestController
@RequestMapping("/api/contact-messages")
@Transactional(rollbackFor = Exception.class)
public class ContactMessageResource {

    private static final Logger LOG = LoggerFactory.getLogger(ContactMessageResource.class);

    private static final String ENTITY_NAME = "contactMessage";

    @Value("${jhipster.clientApp.name:blogDevalgas}")
    private String applicationName;

    private final ContactMessageRepository contactMessageRepository;

    public ContactMessageResource(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    /**
     * {@code POST  /contact-messages} : Create a new contactMessage.
     *
     * @param contactMessage the contactMessage to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new contactMessage, or with status {@code 400 (Bad Request)} if the contactMessage already has an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<ContactMessage> createContactMessage(@Valid @RequestBody ContactMessage contactMessage)
        throws URISyntaxException {
        LOG.debug("REST request to save ContactMessage : {}", contactMessage);
        if (contactMessage.getId() != null) {
            throw new BadRequestAlertException("A new contactMessage cannot already have an ID", ENTITY_NAME, "idexists");
        }
        contactMessage = contactMessageRepository.save(contactMessage);
        return ResponseEntity.created(new URI("/api/contact-messages/" + contactMessage.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, contactMessage.getId().toString()))
            .body(contactMessage);
    }

    /**
     * {@code PUT  /contact-messages/:id} : Updates an existing contactMessage.
     *
     * @param id the id of the contactMessage to save.
     * @param contactMessage the contactMessage to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated contactMessage,
     * or with status {@code 400 (Bad Request)} if the contactMessage is not valid,
     * or with status {@code 500 (Internal Server Error)} if the contactMessage couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<ContactMessage> updateContactMessage(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody ContactMessage contactMessage
    ) throws URISyntaxException {
        LOG.debug("REST request to update ContactMessage : {}, {}", id, contactMessage);
        if (contactMessage.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, contactMessage.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!contactMessageRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        contactMessage = contactMessageRepository.save(contactMessage);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, contactMessage.getId().toString()))
            .body(contactMessage);
    }

    /**
     * {@code PATCH  /contact-messages/:id} : Partial updates given fields of an existing contactMessage, field will ignore if it is null
     *
     * @param id the id of the contactMessage to save.
     * @param contactMessage the contactMessage to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated contactMessage,
     * or with status {@code 400 (Bad Request)} if the contactMessage is not valid,
     * or with status {@code 404 (Not Found)} if the contactMessage is not found,
     * or with status {@code 500 (Internal Server Error)} if the contactMessage couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<ContactMessage> partialUpdateContactMessage(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody ContactMessage contactMessage
    ) throws URISyntaxException {
        LOG.debug("REST request to partially update ContactMessage : {}, {}", id, contactMessage);
        if (contactMessage.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, contactMessage.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!contactMessageRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<ContactMessage> result = contactMessageRepository
            .findById(contactMessage.getId())
            .map(existingContactMessage -> {
                updateIfPresent(existingContactMessage::setName, contactMessage.getName());
                updateIfPresent(existingContactMessage::setEmail, contactMessage.getEmail());
                updateIfPresent(existingContactMessage::setSubject, contactMessage.getSubject());
                updateIfPresent(existingContactMessage::setMessage, contactMessage.getMessage());
                updateIfPresent(existingContactMessage::setStatus, contactMessage.getStatus());
                updateIfPresent(existingContactMessage::setCreatedAt, contactMessage.getCreatedAt());

                return existingContactMessage;
            })
            .map(contactMessageRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, contactMessage.getId().toString())
        );
    }

    /**
     * {@code GET  /contact-messages} : get all the Contact Messages.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Contact Messages in body.
     */
    @GetMapping("")
    public List<ContactMessage> getAllContactMessages() {
        LOG.debug("REST request to get all ContactMessages");
        return contactMessageRepository.findAll();
    }

    /**
     * {@code GET  /contact-messages/:id} : get the "id" contactMessage.
     *
     * @param id the id of the contactMessage to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the contactMessage, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ContactMessage> getContactMessage(@PathVariable("id") Long id) {
        LOG.debug("REST request to get ContactMessage : {}", id);
        Optional<ContactMessage> contactMessage = contactMessageRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(contactMessage);
    }

    /**
     * {@code DELETE  /contact-messages/:id} : delete the "id" contactMessage.
     *
     * @param id the id of the contactMessage to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteContactMessage(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete ContactMessage : {}", id);
        contactMessageRepository.deleteById(id);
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
