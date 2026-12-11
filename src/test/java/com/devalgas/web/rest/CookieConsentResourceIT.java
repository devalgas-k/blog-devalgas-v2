package com.devalgas.web.rest;

import static com.devalgas.domain.CookieConsentAsserts.*;
import static com.devalgas.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.devalgas.IntegrationTest;
import com.devalgas.domain.CookieConsent;
import com.devalgas.domain.enumeration.CookieConsentAction;
import com.devalgas.repository.CookieConsentRepository;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.util.Random;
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
 * Integration tests for the {@link CookieConsentResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class CookieConsentResourceIT {

    private static final String DEFAULT_VISITOR_KEY = "AAAAAAAAAA";
    private static final String UPDATED_VISITOR_KEY = "BBBBBBBBBB";

    private static final String DEFAULT_POLICY_VERSION = "AAAAAAAAAA";
    private static final String UPDATED_POLICY_VERSION = "BBBBBBBBBB";

    private static final Boolean DEFAULT_ANALYTICS = false;
    private static final Boolean UPDATED_ANALYTICS = true;

    private static final CookieConsentAction DEFAULT_ACTION = CookieConsentAction.ACCEPT_ALL;
    private static final CookieConsentAction UPDATED_ACTION = CookieConsentAction.REJECT_OPTIONAL;

    private static final Instant DEFAULT_CONSENT_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CONSENT_AT = Instant.ofEpochMilli(1796905898912L);

    private static final Instant DEFAULT_WITHDRAWN_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_WITHDRAWN_AT = Instant.ofEpochMilli(1796905898912L);

    private static final String ENTITY_API_URL = "/api/cookie-consents";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private CookieConsentRepository cookieConsentRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restCookieConsentMockMvc;

    private CookieConsent cookieConsent;

    private CookieConsent insertedCookieConsent;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static CookieConsent createEntity() {
        return new CookieConsent()
            .visitorKey(DEFAULT_VISITOR_KEY)
            .policyVersion(DEFAULT_POLICY_VERSION)
            .analytics(DEFAULT_ANALYTICS)
            .action(DEFAULT_ACTION)
            .consentAt(DEFAULT_CONSENT_AT)
            .withdrawnAt(DEFAULT_WITHDRAWN_AT);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static CookieConsent createUpdatedEntity() {
        return new CookieConsent()
            .visitorKey(UPDATED_VISITOR_KEY)
            .policyVersion(UPDATED_POLICY_VERSION)
            .analytics(UPDATED_ANALYTICS)
            .action(UPDATED_ACTION)
            .consentAt(UPDATED_CONSENT_AT)
            .withdrawnAt(UPDATED_WITHDRAWN_AT);
    }

    @BeforeEach
    void initTest() {
        cookieConsent = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedCookieConsent != null) {
            cookieConsentRepository.delete(insertedCookieConsent);
            insertedCookieConsent = null;
        }
    }

    @Test
    @Transactional
    void createCookieConsent() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the CookieConsent
        var returnedCookieConsent = om.readValue(
            restCookieConsentMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cookieConsent)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            CookieConsent.class
        );

        // Validate the CookieConsent in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertCookieConsentUpdatableFieldsEquals(returnedCookieConsent, getPersistedCookieConsent(returnedCookieConsent));

        insertedCookieConsent = returnedCookieConsent;
    }

    @Test
    @Transactional
    void createCookieConsentWithExistingId() throws Exception {
        // Create the CookieConsent with an existing ID
        cookieConsent.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restCookieConsentMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cookieConsent)))
            .andExpect(status().isBadRequest());

        // Validate the CookieConsent in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkVisitorKeyIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        cookieConsent.setVisitorKey(null);

        // Create the CookieConsent, which fails.

        restCookieConsentMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cookieConsent)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkPolicyVersionIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        cookieConsent.setPolicyVersion(null);

        // Create the CookieConsent, which fails.

        restCookieConsentMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cookieConsent)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkAnalyticsIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        cookieConsent.setAnalytics(null);

        // Create the CookieConsent, which fails.

        restCookieConsentMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cookieConsent)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkActionIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        cookieConsent.setAction(null);

        // Create the CookieConsent, which fails.

        restCookieConsentMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cookieConsent)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkConsentAtIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        cookieConsent.setConsentAt(null);

        // Create the CookieConsent, which fails.

        restCookieConsentMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cookieConsent)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllCookieConsents() throws Exception {
        // Initialize the database
        insertedCookieConsent = cookieConsentRepository.saveAndFlush(cookieConsent);

        // Get all the cookieConsentList
        restCookieConsentMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(cookieConsent.getId().intValue())))
            .andExpect(jsonPath("$.[*].visitorKey").value(hasItem(DEFAULT_VISITOR_KEY)))
            .andExpect(jsonPath("$.[*].policyVersion").value(hasItem(DEFAULT_POLICY_VERSION)))
            .andExpect(jsonPath("$.[*].analytics").value(hasItem(DEFAULT_ANALYTICS)))
            .andExpect(jsonPath("$.[*].action").value(hasItem(DEFAULT_ACTION.toString())))
            .andExpect(jsonPath("$.[*].consentAt").value(hasItem(DEFAULT_CONSENT_AT.toString())))
            .andExpect(jsonPath("$.[*].withdrawnAt").value(hasItem(DEFAULT_WITHDRAWN_AT.toString())));
    }

    @Test
    @Transactional
    void getCookieConsent() throws Exception {
        // Initialize the database
        insertedCookieConsent = cookieConsentRepository.saveAndFlush(cookieConsent);

        // Get the cookieConsent
        restCookieConsentMockMvc
            .perform(get(ENTITY_API_URL_ID, cookieConsent.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(cookieConsent.getId().intValue()))
            .andExpect(jsonPath("$.visitorKey").value(DEFAULT_VISITOR_KEY))
            .andExpect(jsonPath("$.policyVersion").value(DEFAULT_POLICY_VERSION))
            .andExpect(jsonPath("$.analytics").value(DEFAULT_ANALYTICS))
            .andExpect(jsonPath("$.action").value(DEFAULT_ACTION.toString()))
            .andExpect(jsonPath("$.consentAt").value(DEFAULT_CONSENT_AT.toString()))
            .andExpect(jsonPath("$.withdrawnAt").value(DEFAULT_WITHDRAWN_AT.toString()));
    }

    @Test
    @Transactional
    void getNonExistingCookieConsent() throws Exception {
        // Get the cookieConsent
        restCookieConsentMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingCookieConsent() throws Exception {
        // Initialize the database
        insertedCookieConsent = cookieConsentRepository.saveAndFlush(cookieConsent);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the cookieConsent
        CookieConsent updatedCookieConsent = cookieConsentRepository.findById(cookieConsent.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedCookieConsent are not directly saved in db
        em.detach(updatedCookieConsent);
        updatedCookieConsent
            .visitorKey(UPDATED_VISITOR_KEY)
            .policyVersion(UPDATED_POLICY_VERSION)
            .analytics(UPDATED_ANALYTICS)
            .action(UPDATED_ACTION)
            .consentAt(UPDATED_CONSENT_AT)
            .withdrawnAt(UPDATED_WITHDRAWN_AT);

        restCookieConsentMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedCookieConsent.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedCookieConsent))
            )
            .andExpect(status().isOk());

        // Validate the CookieConsent in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedCookieConsentToMatchAllProperties(updatedCookieConsent);
    }

    @Test
    @Transactional
    void putNonExistingCookieConsent() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cookieConsent.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restCookieConsentMockMvc
            .perform(
                put(ENTITY_API_URL_ID, cookieConsent.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(cookieConsent))
            )
            .andExpect(status().isBadRequest());

        // Validate the CookieConsent in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchCookieConsent() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cookieConsent.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restCookieConsentMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(cookieConsent))
            )
            .andExpect(status().isBadRequest());

        // Validate the CookieConsent in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamCookieConsent() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cookieConsent.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restCookieConsentMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(cookieConsent)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the CookieConsent in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateCookieConsentWithPatch() throws Exception {
        // Initialize the database
        insertedCookieConsent = cookieConsentRepository.saveAndFlush(cookieConsent);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the cookieConsent using partial update
        CookieConsent partialUpdatedCookieConsent = new CookieConsent();
        partialUpdatedCookieConsent.setId(cookieConsent.getId());

        partialUpdatedCookieConsent
            .policyVersion(UPDATED_POLICY_VERSION)
            .analytics(UPDATED_ANALYTICS)
            .action(UPDATED_ACTION)
            .consentAt(UPDATED_CONSENT_AT);

        restCookieConsentMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedCookieConsent.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedCookieConsent))
            )
            .andExpect(status().isOk());

        // Validate the CookieConsent in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertCookieConsentUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedCookieConsent, cookieConsent),
            getPersistedCookieConsent(cookieConsent)
        );
    }

    @Test
    @Transactional
    void fullUpdateCookieConsentWithPatch() throws Exception {
        // Initialize the database
        insertedCookieConsent = cookieConsentRepository.saveAndFlush(cookieConsent);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the cookieConsent using partial update
        CookieConsent partialUpdatedCookieConsent = new CookieConsent();
        partialUpdatedCookieConsent.setId(cookieConsent.getId());

        partialUpdatedCookieConsent
            .visitorKey(UPDATED_VISITOR_KEY)
            .policyVersion(UPDATED_POLICY_VERSION)
            .analytics(UPDATED_ANALYTICS)
            .action(UPDATED_ACTION)
            .consentAt(UPDATED_CONSENT_AT)
            .withdrawnAt(UPDATED_WITHDRAWN_AT);

        restCookieConsentMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedCookieConsent.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedCookieConsent))
            )
            .andExpect(status().isOk());

        // Validate the CookieConsent in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertCookieConsentUpdatableFieldsEquals(partialUpdatedCookieConsent, getPersistedCookieConsent(partialUpdatedCookieConsent));
    }

    @Test
    @Transactional
    void patchNonExistingCookieConsent() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cookieConsent.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restCookieConsentMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, cookieConsent.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(cookieConsent))
            )
            .andExpect(status().isBadRequest());

        // Validate the CookieConsent in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchCookieConsent() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cookieConsent.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restCookieConsentMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(cookieConsent))
            )
            .andExpect(status().isBadRequest());

        // Validate the CookieConsent in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamCookieConsent() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        cookieConsent.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restCookieConsentMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(cookieConsent)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the CookieConsent in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteCookieConsent() throws Exception {
        // Initialize the database
        insertedCookieConsent = cookieConsentRepository.saveAndFlush(cookieConsent);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the cookieConsent
        restCookieConsentMockMvc
            .perform(delete(ENTITY_API_URL_ID, cookieConsent.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return cookieConsentRepository.count();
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

    protected CookieConsent getPersistedCookieConsent(CookieConsent cookieConsent) {
        return cookieConsentRepository.findById(cookieConsent.getId()).orElseThrow();
    }

    protected void assertPersistedCookieConsentToMatchAllProperties(CookieConsent expectedCookieConsent) {
        assertCookieConsentAllPropertiesEquals(expectedCookieConsent, getPersistedCookieConsent(expectedCookieConsent));
    }

    protected void assertPersistedCookieConsentToMatchUpdatableProperties(CookieConsent expectedCookieConsent) {
        assertCookieConsentAllUpdatablePropertiesEquals(expectedCookieConsent, getPersistedCookieConsent(expectedCookieConsent));
    }
}
