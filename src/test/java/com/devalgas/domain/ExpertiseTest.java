package com.devalgas.domain;

import static com.devalgas.domain.ExpertiseTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.devalgas.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class ExpertiseTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Expertise.class);
        Expertise expertise1 = getExpertiseSample1();
        Expertise expertise2 = new Expertise();
        assertThat(expertise1).isNotEqualTo(expertise2);

        expertise2.setId(expertise1.getId());
        assertThat(expertise1).isEqualTo(expertise2);

        expertise2 = getExpertiseSample2();
        assertThat(expertise1).isNotEqualTo(expertise2);
    }
}
