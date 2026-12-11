package com.devalgas.domain;

import static com.devalgas.domain.ProjectTestSamples.*;
import static com.devalgas.domain.TechnologyTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.devalgas.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class TechnologyTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Technology.class);
        Technology technology1 = getTechnologySample1();
        Technology technology2 = new Technology();
        assertThat(technology1).isNotEqualTo(technology2);

        technology2.setId(technology1.getId());
        assertThat(technology1).isEqualTo(technology2);

        technology2 = getTechnologySample2();
        assertThat(technology1).isNotEqualTo(technology2);
    }

    @Test
    void projectsTest() {
        Technology technology = getTechnologyRandomSampleGenerator();
        Project projectBack = getProjectRandomSampleGenerator();

        technology.addProjects(projectBack);
        assertThat(technology.getProjectses()).containsOnly(projectBack);
        assertThat(projectBack.getTechnologieses()).containsOnly(technology);

        technology.removeProjects(projectBack);
        assertThat(technology.getProjectses()).doesNotContain(projectBack);
        assertThat(projectBack.getTechnologieses()).doesNotContain(technology);

        technology.projectses(new HashSet<>(Set.of(projectBack)));
        assertThat(technology.getProjectses()).containsOnly(projectBack);
        assertThat(projectBack.getTechnologieses()).containsOnly(technology);

        technology.setProjectses(new HashSet<>());
        assertThat(technology.getProjectses()).doesNotContain(projectBack);
        assertThat(projectBack.getTechnologieses()).doesNotContain(technology);
    }
}
