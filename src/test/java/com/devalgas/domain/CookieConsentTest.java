package com.devalgas.domain;

import static com.devalgas.domain.CookieConsentTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.devalgas.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class CookieConsentTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(CookieConsent.class);
        CookieConsent cookieConsent1 = getCookieConsentSample1();
        CookieConsent cookieConsent2 = new CookieConsent();
        assertThat(cookieConsent1).isNotEqualTo(cookieConsent2);

        cookieConsent2.setId(cookieConsent1.getId());
        assertThat(cookieConsent1).isEqualTo(cookieConsent2);

        cookieConsent2 = getCookieConsentSample2();
        assertThat(cookieConsent1).isNotEqualTo(cookieConsent2);
    }
}
