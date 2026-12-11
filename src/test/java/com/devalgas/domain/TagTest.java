package com.devalgas.domain;

import static com.devalgas.domain.ArticleTestSamples.*;
import static com.devalgas.domain.TagTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.devalgas.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class TagTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Tag.class);
        Tag tag1 = getTagSample1();
        Tag tag2 = new Tag();
        assertThat(tag1).isNotEqualTo(tag2);

        tag2.setId(tag1.getId());
        assertThat(tag1).isEqualTo(tag2);

        tag2 = getTagSample2();
        assertThat(tag1).isNotEqualTo(tag2);
    }

    @Test
    void articlesTest() {
        Tag tag = getTagRandomSampleGenerator();
        Article articleBack = getArticleRandomSampleGenerator();

        tag.addArticles(articleBack);
        assertThat(tag.getArticleses()).containsOnly(articleBack);
        assertThat(articleBack.getTagses()).containsOnly(tag);

        tag.removeArticles(articleBack);
        assertThat(tag.getArticleses()).doesNotContain(articleBack);
        assertThat(articleBack.getTagses()).doesNotContain(tag);

        tag.articleses(new HashSet<>(Set.of(articleBack)));
        assertThat(tag.getArticleses()).containsOnly(articleBack);
        assertThat(articleBack.getTagses()).containsOnly(tag);

        tag.setArticleses(new HashSet<>());
        assertThat(tag.getArticleses()).doesNotContain(articleBack);
        assertThat(articleBack.getTagses()).doesNotContain(tag);
    }
}
