package com.devalgas.domain;

import static com.devalgas.domain.ArticleTestSamples.*;
import static com.devalgas.domain.CategoryTestSamples.*;
import static com.devalgas.domain.TagTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.devalgas.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class ArticleTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Article.class);
        Article article1 = getArticleSample1();
        Article article2 = new Article();
        assertThat(article1).isNotEqualTo(article2);

        article2.setId(article1.getId());
        assertThat(article1).isEqualTo(article2);

        article2 = getArticleSample2();
        assertThat(article1).isNotEqualTo(article2);
    }

    @Test
    void categoryTest() {
        Article article = getArticleRandomSampleGenerator();
        Category categoryBack = getCategoryRandomSampleGenerator();

        article.setCategory(categoryBack);
        assertThat(article.getCategory()).isEqualTo(categoryBack);

        article.category(null);
        assertThat(article.getCategory()).isNull();
    }

    @Test
    void tagsTest() {
        Article article = getArticleRandomSampleGenerator();
        Tag tagBack = getTagRandomSampleGenerator();

        article.addTags(tagBack);
        assertThat(article.getTagses()).containsOnly(tagBack);

        article.removeTags(tagBack);
        assertThat(article.getTagses()).doesNotContain(tagBack);

        article.tagses(new HashSet<>(Set.of(tagBack)));
        assertThat(article.getTagses()).containsOnly(tagBack);

        article.setTagses(new HashSet<>());
        assertThat(article.getTagses()).doesNotContain(tagBack);
    }
}
