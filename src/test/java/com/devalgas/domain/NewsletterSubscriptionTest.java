package com.devalgas.domain;

import static com.devalgas.domain.NewsletterSubscriptionTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.devalgas.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class NewsletterSubscriptionTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(NewsletterSubscription.class);
        NewsletterSubscription newsletterSubscription1 = getNewsletterSubscriptionSample1();
        NewsletterSubscription newsletterSubscription2 = new NewsletterSubscription();
        assertThat(newsletterSubscription1).isNotEqualTo(newsletterSubscription2);

        newsletterSubscription2.setId(newsletterSubscription1.getId());
        assertThat(newsletterSubscription1).isEqualTo(newsletterSubscription2);

        newsletterSubscription2 = getNewsletterSubscriptionSample2();
        assertThat(newsletterSubscription1).isNotEqualTo(newsletterSubscription2);
    }
}
