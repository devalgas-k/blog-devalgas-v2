package com.devalgas.domain;

import static com.devalgas.domain.ProjectTestSamples.*;
import static com.devalgas.domain.TechnologyTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.devalgas.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class ProjectTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Project.class);
        Project project1 = getProjectSample1();
        Project project2 = new Project();
        assertThat(project1).isNotEqualTo(project2);

        project2.setId(project1.getId());
        assertThat(project1).isEqualTo(project2);

        project2 = getProjectSample2();
        assertThat(project1).isNotEqualTo(project2);
    }

    @Test
    void technologiesTest() {
        Project project = getProjectRandomSampleGenerator();
        Technology technologyBack = getTechnologyRandomSampleGenerator();

        project.addTechnologies(technologyBack);
        assertThat(project.getTechnologieses()).containsOnly(technologyBack);

        project.removeTechnologies(technologyBack);
        assertThat(project.getTechnologieses()).doesNotContain(technologyBack);

        project.technologieses(new HashSet<>(Set.of(technologyBack)));
        assertThat(project.getTechnologieses()).containsOnly(technologyBack);

        project.setTechnologieses(new HashSet<>());
        assertThat(project.getTechnologieses()).doesNotContain(technologyBack);
    }
}
