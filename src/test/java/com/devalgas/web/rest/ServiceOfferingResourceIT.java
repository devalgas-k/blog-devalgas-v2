package com.devalgas.web.rest;

import static com.devalgas.domain.ServiceOfferingAsserts.*;
import static com.devalgas.web.rest.TestUtil.createUpdateProxyForBean;
import static com.devalgas.web.rest.TestUtil.sameNumber;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.devalgas.IntegrationTest;
import com.devalgas.domain.ServiceOffering;
import com.devalgas.domain.enumeration.ServiceType;
import com.devalgas.repository.ServiceOfferingRepository;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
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
 * Integration tests for the {@link ServiceOfferingResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class ServiceOfferingResourceIT {

    private static final String DEFAULT_TITLE = "AAAAAAAAAA";
    private static final String UPDATED_TITLE = "BBBBBBBBBB";

    private static final String DEFAULT_SLUG = "m-ggd3wi-zht76e";
    private static final String UPDATED_SLUG = "a16liy-8c-5";

    private static final ServiceType DEFAULT_TYPE = ServiceType.REGIE;
    private static final ServiceType UPDATED_TYPE = ServiceType.FORFAIT;

    private static final String DEFAULT_DESCRIPTION = "AAAAAAAAAA";
    private static final String UPDATED_DESCRIPTION = "BBBBBBBBBB";

    private static final BigDecimal DEFAULT_PRICE_FROM = new BigDecimal(0);
    private static final BigDecimal UPDATED_PRICE_FROM = new BigDecimal(1);

    private static final String DEFAULT_CURRENCY = "LTW";
    private static final String UPDATED_CURRENCY = "MRF";

    private static final String DEFAULT_PRICE_LABEL = "AAAAAAAAAA";
    private static final String UPDATED_PRICE_LABEL = "BBBBBBBBBB";

    private static final Integer DEFAULT_DISPLAY_ORDER = 0;
    private static final Integer UPDATED_DISPLAY_ORDER = 1;

    private static final Boolean DEFAULT_ACTIVE = false;
    private static final Boolean UPDATED_ACTIVE = true;

    private static final String ENTITY_API_URL = "/api/service-offerings";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    @Autowired
    private ObjectMapper om;

    @Autowired
    private ServiceOfferingRepository serviceOfferingRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restServiceOfferingMockMvc;

    private ServiceOffering serviceOffering;

    private ServiceOffering insertedServiceOffering;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static ServiceOffering createEntity() {
        return new ServiceOffering()
            .title(DEFAULT_TITLE)
            .slug(DEFAULT_SLUG)
            .type(DEFAULT_TYPE)
            .description(DEFAULT_DESCRIPTION)
            .priceFrom(DEFAULT_PRICE_FROM)
            .currency(DEFAULT_CURRENCY)
            .priceLabel(DEFAULT_PRICE_LABEL)
            .displayOrder(DEFAULT_DISPLAY_ORDER)
            .active(DEFAULT_ACTIVE);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static ServiceOffering createUpdatedEntity() {
        return new ServiceOffering()
            .title(UPDATED_TITLE)
            .slug(UPDATED_SLUG)
            .type(UPDATED_TYPE)
            .description(UPDATED_DESCRIPTION)
            .priceFrom(UPDATED_PRICE_FROM)
            .currency(UPDATED_CURRENCY)
            .priceLabel(UPDATED_PRICE_LABEL)
            .displayOrder(UPDATED_DISPLAY_ORDER)
            .active(UPDATED_ACTIVE);
    }

    @BeforeEach
    void initTest() {
        serviceOffering = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedServiceOffering != null) {
            serviceOfferingRepository.delete(insertedServiceOffering);
            insertedServiceOffering = null;
        }
    }

    @Test
    @Transactional
    void createServiceOffering() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the ServiceOffering
        var returnedServiceOffering = om.readValue(
            restServiceOfferingMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(serviceOffering)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            ServiceOffering.class
        );

        // Validate the ServiceOffering in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertServiceOfferingUpdatableFieldsEquals(returnedServiceOffering, getPersistedServiceOffering(returnedServiceOffering));

        insertedServiceOffering = returnedServiceOffering;
    }

    @Test
    @Transactional
    void createServiceOfferingWithExistingId() throws Exception {
        // Create the ServiceOffering with an existing ID
        serviceOffering.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restServiceOfferingMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(serviceOffering)))
            .andExpect(status().isBadRequest());

        // Validate the ServiceOffering in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkTitleIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        serviceOffering.setTitle(null);

        // Create the ServiceOffering, which fails.

        restServiceOfferingMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(serviceOffering)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkSlugIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        serviceOffering.setSlug(null);

        // Create the ServiceOffering, which fails.

        restServiceOfferingMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(serviceOffering)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkTypeIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        serviceOffering.setType(null);

        // Create the ServiceOffering, which fails.

        restServiceOfferingMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(serviceOffering)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkActiveIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        serviceOffering.setActive(null);

        // Create the ServiceOffering, which fails.

        restServiceOfferingMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(serviceOffering)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllServiceOfferings() throws Exception {
        // Initialize the database
        insertedServiceOffering = serviceOfferingRepository.saveAndFlush(serviceOffering);

        // Get all the serviceOfferingList
        restServiceOfferingMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(serviceOffering.getId().intValue())))
            .andExpect(jsonPath("$.[*].title").value(hasItem(DEFAULT_TITLE)))
            .andExpect(jsonPath("$.[*].slug").value(hasItem(DEFAULT_SLUG)))
            .andExpect(jsonPath("$.[*].type").value(hasItem(DEFAULT_TYPE.toString())))
            .andExpect(jsonPath("$.[*].description").value(hasItem(DEFAULT_DESCRIPTION)))
            .andExpect(jsonPath("$.[*].priceFrom").value(hasItem(sameNumber(DEFAULT_PRICE_FROM))))
            .andExpect(jsonPath("$.[*].currency").value(hasItem(DEFAULT_CURRENCY)))
            .andExpect(jsonPath("$.[*].priceLabel").value(hasItem(DEFAULT_PRICE_LABEL)))
            .andExpect(jsonPath("$.[*].displayOrder").value(hasItem(DEFAULT_DISPLAY_ORDER)))
            .andExpect(jsonPath("$.[*].active").value(hasItem(DEFAULT_ACTIVE)));
    }

    @Test
    @Transactional
    void getServiceOffering() throws Exception {
        // Initialize the database
        insertedServiceOffering = serviceOfferingRepository.saveAndFlush(serviceOffering);

        // Get the serviceOffering
        restServiceOfferingMockMvc
            .perform(get(ENTITY_API_URL_ID, serviceOffering.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(serviceOffering.getId().intValue()))
            .andExpect(jsonPath("$.title").value(DEFAULT_TITLE))
            .andExpect(jsonPath("$.slug").value(DEFAULT_SLUG))
            .andExpect(jsonPath("$.type").value(DEFAULT_TYPE.toString()))
            .andExpect(jsonPath("$.description").value(DEFAULT_DESCRIPTION))
            .andExpect(jsonPath("$.priceFrom").value(sameNumber(DEFAULT_PRICE_FROM)))
            .andExpect(jsonPath("$.currency").value(DEFAULT_CURRENCY))
            .andExpect(jsonPath("$.priceLabel").value(DEFAULT_PRICE_LABEL))
            .andExpect(jsonPath("$.displayOrder").value(DEFAULT_DISPLAY_ORDER))
            .andExpect(jsonPath("$.active").value(DEFAULT_ACTIVE));
    }

    @Test
    @Transactional
    void getNonExistingServiceOffering() throws Exception {
        // Get the serviceOffering
        restServiceOfferingMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingServiceOffering() throws Exception {
        // Initialize the database
        insertedServiceOffering = serviceOfferingRepository.saveAndFlush(serviceOffering);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the serviceOffering
        ServiceOffering updatedServiceOffering = serviceOfferingRepository.findById(serviceOffering.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedServiceOffering are not directly saved in db
        em.detach(updatedServiceOffering);
        updatedServiceOffering
            .title(UPDATED_TITLE)
            .slug(UPDATED_SLUG)
            .type(UPDATED_TYPE)
            .description(UPDATED_DESCRIPTION)
            .priceFrom(UPDATED_PRICE_FROM)
            .currency(UPDATED_CURRENCY)
            .priceLabel(UPDATED_PRICE_LABEL)
            .displayOrder(UPDATED_DISPLAY_ORDER)
            .active(UPDATED_ACTIVE);

        restServiceOfferingMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedServiceOffering.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedServiceOffering))
            )
            .andExpect(status().isOk());

        // Validate the ServiceOffering in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedServiceOfferingToMatchAllProperties(updatedServiceOffering);
    }

    @Test
    @Transactional
    void putNonExistingServiceOffering() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        serviceOffering.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restServiceOfferingMockMvc
            .perform(
                put(ENTITY_API_URL_ID, serviceOffering.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(serviceOffering))
            )
            .andExpect(status().isBadRequest());

        // Validate the ServiceOffering in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchServiceOffering() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        serviceOffering.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restServiceOfferingMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(serviceOffering))
            )
            .andExpect(status().isBadRequest());

        // Validate the ServiceOffering in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamServiceOffering() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        serviceOffering.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restServiceOfferingMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(serviceOffering)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the ServiceOffering in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateServiceOfferingWithPatch() throws Exception {
        // Initialize the database
        insertedServiceOffering = serviceOfferingRepository.saveAndFlush(serviceOffering);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the serviceOffering using partial update
        ServiceOffering partialUpdatedServiceOffering = new ServiceOffering();
        partialUpdatedServiceOffering.setId(serviceOffering.getId());

        partialUpdatedServiceOffering
            .slug(UPDATED_SLUG)
            .description(UPDATED_DESCRIPTION)
            .priceFrom(UPDATED_PRICE_FROM)
            .currency(UPDATED_CURRENCY)
            .active(UPDATED_ACTIVE);

        restServiceOfferingMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedServiceOffering.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedServiceOffering))
            )
            .andExpect(status().isOk());

        // Validate the ServiceOffering in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertServiceOfferingUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedServiceOffering, serviceOffering),
            getPersistedServiceOffering(serviceOffering)
        );
    }

    @Test
    @Transactional
    void fullUpdateServiceOfferingWithPatch() throws Exception {
        // Initialize the database
        insertedServiceOffering = serviceOfferingRepository.saveAndFlush(serviceOffering);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the serviceOffering using partial update
        ServiceOffering partialUpdatedServiceOffering = new ServiceOffering();
        partialUpdatedServiceOffering.setId(serviceOffering.getId());

        partialUpdatedServiceOffering
            .title(UPDATED_TITLE)
            .slug(UPDATED_SLUG)
            .type(UPDATED_TYPE)
            .description(UPDATED_DESCRIPTION)
            .priceFrom(UPDATED_PRICE_FROM)
            .currency(UPDATED_CURRENCY)
            .priceLabel(UPDATED_PRICE_LABEL)
            .displayOrder(UPDATED_DISPLAY_ORDER)
            .active(UPDATED_ACTIVE);

        restServiceOfferingMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedServiceOffering.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedServiceOffering))
            )
            .andExpect(status().isOk());

        // Validate the ServiceOffering in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertServiceOfferingUpdatableFieldsEquals(
            partialUpdatedServiceOffering,
            getPersistedServiceOffering(partialUpdatedServiceOffering)
        );
    }

    @Test
    @Transactional
    void patchNonExistingServiceOffering() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        serviceOffering.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restServiceOfferingMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, serviceOffering.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(serviceOffering))
            )
            .andExpect(status().isBadRequest());

        // Validate the ServiceOffering in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchServiceOffering() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        serviceOffering.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restServiceOfferingMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(serviceOffering))
            )
            .andExpect(status().isBadRequest());

        // Validate the ServiceOffering in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamServiceOffering() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        serviceOffering.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restServiceOfferingMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(serviceOffering)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the ServiceOffering in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteServiceOffering() throws Exception {
        // Initialize the database
        insertedServiceOffering = serviceOfferingRepository.saveAndFlush(serviceOffering);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the serviceOffering
        restServiceOfferingMockMvc
            .perform(delete(ENTITY_API_URL_ID, serviceOffering.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return serviceOfferingRepository.count();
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

    protected ServiceOffering getPersistedServiceOffering(ServiceOffering serviceOffering) {
        return serviceOfferingRepository.findById(serviceOffering.getId()).orElseThrow();
    }

    protected void assertPersistedServiceOfferingToMatchAllProperties(ServiceOffering expectedServiceOffering) {
        assertServiceOfferingAllPropertiesEquals(expectedServiceOffering, getPersistedServiceOffering(expectedServiceOffering));
    }

    protected void assertPersistedServiceOfferingToMatchUpdatableProperties(ServiceOffering expectedServiceOffering) {
        assertServiceOfferingAllUpdatablePropertiesEquals(expectedServiceOffering, getPersistedServiceOffering(expectedServiceOffering));
    }
}
