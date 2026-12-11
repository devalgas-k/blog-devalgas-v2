package com.devalgas.web.rest;

import static com.devalgas.domain.NewsletterSubscriptionAsserts.*;
import static com.devalgas.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.devalgas.IntegrationTest;
import com.devalgas.domain.NewsletterSubscription;
import com.devalgas.domain.enumeration.NewsletterStatus;
import com.devalgas.repository.NewsletterSubscriptionRepository;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

/**
 * Integration tests for the {@link NewsletterSubscriptionResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class NewsletterSubscriptionResourceIT {

    private static final String DEFAULT_EMAIL = "To:%|e@a0B\\B.u!`f";
    private static final String UPDATED_EMAIL = "M@JQkN.a|15";

    private static final Boolean DEFAULT_CONSENT = false;
    private static final Boolean UPDATED_CONSENT = true;

    private static final Instant DEFAULT_CONSENT_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CONSENT_AT = Instant.ofEpochMilli(1796905898912L);

    private static final NewsletterStatus DEFAULT_STATUS = NewsletterStatus.PENDING;
    private static final NewsletterStatus UPDATED_STATUS = NewsletterStatus.CONFIRMED;

    private static final UUID DEFAULT_CONFIRMATION_TOKEN = UUID.randomUUID();
    private static final UUID UPDATED_CONFIRMATION_TOKEN = UUID.randomUUID();

    private static final UUID DEFAULT_UNSUBSCRIBE_TOKEN = UUID.randomUUID();
    private static final UUID UPDATED_UNSUBSCRIBE_TOKEN = UUID.randomUUID();

    private static final Instant DEFAULT_CREATED_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CREATED_AT = Instant.ofEpochMilli(1796905898912L);

    private static final Instant DEFAULT_CONFIRMED_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CONFIRMED_AT = Instant.ofEpochMilli(1796905898912L);

    private static final Instant DEFAULT_UNSUBSCRIBED_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_UNSUBSCRIBED_AT = Instant.ofEpochMilli(1796905898912L);

    private static final String ENTITY_API_URL = "/api/newsletter-subscriptions";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private NewsletterSubscriptionRepository newsletterSubscriptionRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restNewsletterSubscriptionMockMvc;

    private NewsletterSubscription newsletterSubscription;

    private NewsletterSubscription insertedNewsletterSubscription;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static NewsletterSubscription createEntity() {
        return new NewsletterSubscription()
            .email(DEFAULT_EMAIL)
            .consent(DEFAULT_CONSENT)
            .consentAt(DEFAULT_CONSENT_AT)
            .status(DEFAULT_STATUS)
            .confirmationToken(DEFAULT_CONFIRMATION_TOKEN)
            .unsubscribeToken(DEFAULT_UNSUBSCRIBE_TOKEN)
            .createdAt(DEFAULT_CREATED_AT)
            .confirmedAt(DEFAULT_CONFIRMED_AT)
            .unsubscribedAt(DEFAULT_UNSUBSCRIBED_AT);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static NewsletterSubscription createUpdatedEntity() {
        return new NewsletterSubscription()
            .email(UPDATED_EMAIL)
            .consent(UPDATED_CONSENT)
            .consentAt(UPDATED_CONSENT_AT)
            .status(UPDATED_STATUS)
            .confirmationToken(UPDATED_CONFIRMATION_TOKEN)
            .unsubscribeToken(UPDATED_UNSUBSCRIBE_TOKEN)
            .createdAt(UPDATED_CREATED_AT)
            .confirmedAt(UPDATED_CONFIRMED_AT)
            .unsubscribedAt(UPDATED_UNSUBSCRIBED_AT);
    }

    @BeforeEach
    void initTest() {
        newsletterSubscription = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedNewsletterSubscription != null) {
            newsletterSubscriptionRepository.delete(insertedNewsletterSubscription);
            insertedNewsletterSubscription = null;
        }
    }

    @Test
    @Transactional
    void createNewsletterSubscription() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the NewsletterSubscription
        var returnedNewsletterSubscription = om.readValue(
            restNewsletterSubscriptionMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            NewsletterSubscription.class
        );

        // Validate the NewsletterSubscription in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertNewsletterSubscriptionUpdatableFieldsEquals(
            returnedNewsletterSubscription,
            getPersistedNewsletterSubscription(returnedNewsletterSubscription)
        );

        insertedNewsletterSubscription = returnedNewsletterSubscription;
    }

    @Test
    @Transactional
    void createNewsletterSubscriptionWithExistingId() throws Exception {
        // Create the NewsletterSubscription with an existing ID
        newsletterSubscription.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restNewsletterSubscriptionMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isBadRequest());

        // Validate the NewsletterSubscription in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkEmailIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        newsletterSubscription.setEmail(null);

        // Create the NewsletterSubscription, which fails.

        restNewsletterSubscriptionMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkConsentIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        newsletterSubscription.setConsent(null);

        // Create the NewsletterSubscription, which fails.

        restNewsletterSubscriptionMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkConsentAtIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        newsletterSubscription.setConsentAt(null);

        // Create the NewsletterSubscription, which fails.

        restNewsletterSubscriptionMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkStatusIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        newsletterSubscription.setStatus(null);

        // Create the NewsletterSubscription, which fails.

        restNewsletterSubscriptionMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkConfirmationTokenIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        newsletterSubscription.setConfirmationToken(null);

        // Create the NewsletterSubscription, which fails.

        restNewsletterSubscriptionMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkUnsubscribeTokenIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        newsletterSubscription.setUnsubscribeToken(null);

        // Create the NewsletterSubscription, which fails.

        restNewsletterSubscriptionMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCreatedAtIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        newsletterSubscription.setCreatedAt(null);

        // Create the NewsletterSubscription, which fails.

        restNewsletterSubscriptionMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllNewsletterSubscriptions() throws Exception {
        // Initialize the database
        insertedNewsletterSubscription = newsletterSubscriptionRepository.saveAndFlush(newsletterSubscription);

        // Get all the newsletterSubscriptionList
        restNewsletterSubscriptionMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(newsletterSubscription.getId().intValue())))
            .andExpect(jsonPath("$.[*].email").value(hasItem(DEFAULT_EMAIL)))
            .andExpect(jsonPath("$.[*].consent").value(hasItem(DEFAULT_CONSENT)))
            .andExpect(jsonPath("$.[*].consentAt").value(hasItem(DEFAULT_CONSENT_AT.toString())))
            .andExpect(jsonPath("$.[*].status").value(hasItem(DEFAULT_STATUS.toString())))
            .andExpect(jsonPath("$.[*].confirmationToken").value(hasItem(DEFAULT_CONFIRMATION_TOKEN.toString())))
            .andExpect(jsonPath("$.[*].unsubscribeToken").value(hasItem(DEFAULT_UNSUBSCRIBE_TOKEN.toString())))
            .andExpect(jsonPath("$.[*].createdAt").value(hasItem(DEFAULT_CREATED_AT.toString())))
            .andExpect(jsonPath("$.[*].confirmedAt").value(hasItem(DEFAULT_CONFIRMED_AT.toString())))
            .andExpect(jsonPath("$.[*].unsubscribedAt").value(hasItem(DEFAULT_UNSUBSCRIBED_AT.toString())));
    }

    @Test
    @Transactional
    void getNewsletterSubscription() throws Exception {
        // Initialize the database
        insertedNewsletterSubscription = newsletterSubscriptionRepository.saveAndFlush(newsletterSubscription);

        // Get the newsletterSubscription
        restNewsletterSubscriptionMockMvc
            .perform(get(ENTITY_API_URL_ID, newsletterSubscription.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(newsletterSubscription.getId().intValue()))
            .andExpect(jsonPath("$.email").value(DEFAULT_EMAIL))
            .andExpect(jsonPath("$.consent").value(DEFAULT_CONSENT))
            .andExpect(jsonPath("$.consentAt").value(DEFAULT_CONSENT_AT.toString()))
            .andExpect(jsonPath("$.status").value(DEFAULT_STATUS.toString()))
            .andExpect(jsonPath("$.confirmationToken").value(DEFAULT_CONFIRMATION_TOKEN.toString()))
            .andExpect(jsonPath("$.unsubscribeToken").value(DEFAULT_UNSUBSCRIBE_TOKEN.toString()))
            .andExpect(jsonPath("$.createdAt").value(DEFAULT_CREATED_AT.toString()))
            .andExpect(jsonPath("$.confirmedAt").value(DEFAULT_CONFIRMED_AT.toString()))
            .andExpect(jsonPath("$.unsubscribedAt").value(DEFAULT_UNSUBSCRIBED_AT.toString()));
    }

    @Test
    @Transactional
    void getNonExistingNewsletterSubscription() throws Exception {
        // Get the newsletterSubscription
        restNewsletterSubscriptionMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingNewsletterSubscription() throws Exception {
        // Initialize the database
        insertedNewsletterSubscription = newsletterSubscriptionRepository.saveAndFlush(newsletterSubscription);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the newsletterSubscription
        NewsletterSubscription updatedNewsletterSubscription = newsletterSubscriptionRepository
            .findById(newsletterSubscription.getId())
            .orElseThrow();
        // Disconnect from session so that the updates on updatedNewsletterSubscription are not directly saved in db
        em.detach(updatedNewsletterSubscription);
        updatedNewsletterSubscription
            .email(UPDATED_EMAIL)
            .consent(UPDATED_CONSENT)
            .consentAt(UPDATED_CONSENT_AT)
            .status(UPDATED_STATUS)
            .confirmationToken(UPDATED_CONFIRMATION_TOKEN)
            .unsubscribeToken(UPDATED_UNSUBSCRIBE_TOKEN)
            .createdAt(UPDATED_CREATED_AT)
            .confirmedAt(UPDATED_CONFIRMED_AT)
            .unsubscribedAt(UPDATED_UNSUBSCRIBED_AT);

        restNewsletterSubscriptionMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedNewsletterSubscription.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedNewsletterSubscription))
            )
            .andExpect(status().isOk());

        // Validate the NewsletterSubscription in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedNewsletterSubscriptionToMatchAllProperties(updatedNewsletterSubscription);
    }

    @Test
    @Transactional
    void putNonExistingNewsletterSubscription() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        newsletterSubscription.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restNewsletterSubscriptionMockMvc
            .perform(
                put(ENTITY_API_URL_ID, newsletterSubscription.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(newsletterSubscription))
            )
            .andExpect(status().isBadRequest());

        // Validate the NewsletterSubscription in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchNewsletterSubscription() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        newsletterSubscription.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restNewsletterSubscriptionMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(newsletterSubscription))
            )
            .andExpect(status().isBadRequest());

        // Validate the NewsletterSubscription in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamNewsletterSubscription() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        newsletterSubscription.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restNewsletterSubscriptionMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(newsletterSubscription)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the NewsletterSubscription in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateNewsletterSubscriptionWithPatch() throws Exception {
        // Initialize the database
        insertedNewsletterSubscription = newsletterSubscriptionRepository.saveAndFlush(newsletterSubscription);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the newsletterSubscription using partial update
        NewsletterSubscription partialUpdatedNewsletterSubscription = new NewsletterSubscription();
        partialUpdatedNewsletterSubscription.setId(newsletterSubscription.getId());

        partialUpdatedNewsletterSubscription
            .email(UPDATED_EMAIL)
            .consent(UPDATED_CONSENT)
            .status(UPDATED_STATUS)
            .createdAt(UPDATED_CREATED_AT)
            .confirmedAt(UPDATED_CONFIRMED_AT);

        restNewsletterSubscriptionMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedNewsletterSubscription.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedNewsletterSubscription))
            )
            .andExpect(status().isOk());

        // Validate the NewsletterSubscription in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertNewsletterSubscriptionUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedNewsletterSubscription, newsletterSubscription),
            getPersistedNewsletterSubscription(newsletterSubscription)
        );
    }

    @Test
    @Transactional
    void fullUpdateNewsletterSubscriptionWithPatch() throws Exception {
        // Initialize the database
        insertedNewsletterSubscription = newsletterSubscriptionRepository.saveAndFlush(newsletterSubscription);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the newsletterSubscription using partial update
        NewsletterSubscription partialUpdatedNewsletterSubscription = new NewsletterSubscription();
        partialUpdatedNewsletterSubscription.setId(newsletterSubscription.getId());

        partialUpdatedNewsletterSubscription
            .email(UPDATED_EMAIL)
            .consent(UPDATED_CONSENT)
            .consentAt(UPDATED_CONSENT_AT)
            .status(UPDATED_STATUS)
            .confirmationToken(UPDATED_CONFIRMATION_TOKEN)
            .unsubscribeToken(UPDATED_UNSUBSCRIBE_TOKEN)
            .createdAt(UPDATED_CREATED_AT)
            .confirmedAt(UPDATED_CONFIRMED_AT)
            .unsubscribedAt(UPDATED_UNSUBSCRIBED_AT);

        restNewsletterSubscriptionMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedNewsletterSubscription.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedNewsletterSubscription))
            )
            .andExpect(status().isOk());

        // Validate the NewsletterSubscription in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertNewsletterSubscriptionUpdatableFieldsEquals(
            partialUpdatedNewsletterSubscription,
            getPersistedNewsletterSubscription(partialUpdatedNewsletterSubscription)
        );
    }

    @Test
    @Transactional
    void patchNonExistingNewsletterSubscription() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        newsletterSubscription.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restNewsletterSubscriptionMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, newsletterSubscription.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(newsletterSubscription))
            )
            .andExpect(status().isBadRequest());

        // Validate the NewsletterSubscription in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchNewsletterSubscription() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        newsletterSubscription.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restNewsletterSubscriptionMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(newsletterSubscription))
            )
            .andExpect(status().isBadRequest());

        // Validate the NewsletterSubscription in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamNewsletterSubscription() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        newsletterSubscription.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restNewsletterSubscriptionMockMvc
            .perform(
                patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(newsletterSubscription))
            )
            .andExpect(status().isMethodNotAllowed());

        // Validate the NewsletterSubscription in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteNewsletterSubscription() throws Exception {
        // Initialize the database
        insertedNewsletterSubscription = newsletterSubscriptionRepository.saveAndFlush(newsletterSubscription);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the newsletterSubscription
        restNewsletterSubscriptionMockMvc
            .perform(delete(ENTITY_API_URL_ID, newsletterSubscription.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return newsletterSubscriptionRepository.count();
    }

    protected void assertIncrementedRepositoryCount(long countBefore) {
        assertThat(countBefore + 1).isEqualTo(getRepositoryCount());
    }

    protected void assertDecrementedRepositoryCount(long countBefore) {
        assertThat(countBefore - 1).isEqualTo(getRepositoryCount());
    }

    protected void assertSameRepositoryCount(long countBefore) {
        assertThat(countBefore).isEqualTo(getRepositoryCount());
    }

    protected NewsletterSubscription getPersistedNewsletterSubscription(NewsletterSubscription newsletterSubscription) {
        return newsletterSubscriptionRepository.findById(newsletterSubscription.getId()).orElseThrow();
    }

    protected void assertPersistedNewsletterSubscriptionToMatchAllProperties(NewsletterSubscription expectedNewsletterSubscription) {
        assertNewsletterSubscriptionAllPropertiesEquals(
            expectedNewsletterSubscription,
            getPersistedNewsletterSubscription(expectedNewsletterSubscription)
        );
    }

    protected void assertPersistedNewsletterSubscriptionToMatchUpdatableProperties(NewsletterSubscription expectedNewsletterSubscription) {
        assertNewsletterSubscriptionAllUpdatablePropertiesEquals(
            expectedNewsletterSubscription,
            getPersistedNewsletterSubscription(expectedNewsletterSubscription)
        );
    }
}
