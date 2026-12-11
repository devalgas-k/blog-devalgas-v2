package com.devalgas.web.rest.custom;

import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.devalgas.IntegrationTest;
import com.devalgas.domain.Article;
import com.devalgas.domain.Category;
import com.devalgas.domain.Project;
import com.devalgas.domain.Tag;
import com.devalgas.domain.Technology;
import com.devalgas.domain.enumeration.ArticleStatus;
import com.devalgas.domain.enumeration.ProjectStatus;
import com.devalgas.domain.enumeration.TechnologyCategory;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.util.Set;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

/**
 * Anonymous calls on purpose: the public API must answer without authentication.
 */
@IntegrationTest
@AutoConfigureMockMvc
@Transactional
class PublicContentExtResourceIT {

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc mockMvc;

    private Technology technology(String name, boolean active) {
        Technology technology = new Technology().name(name).category(TechnologyCategory.BACKEND).active(active).displayOrder(1);
        em.persist(technology);
        return technology;
    }

    private Category category(String slug) {
        Category category = new Category().name("Cat " + slug).slug(slug);
        em.persist(category);
        return category;
    }

    private Article article(String slug, ArticleStatus status, Category category, Instant publishedAt, String html) {
        Article article = new Article()
            .title("Title " + slug)
            .slug(slug)
            .excerpt("Excerpt " + slug)
            .contentMd("md")
            .contentHtml(html)
            .renderVersion(1)
            .status(status)
            .publishedAt(publishedAt)
            .updatedAt(Instant.now())
            .category(category);
        em.persist(article);
        return article;
    }

    @Test
    void technologiesReturnsOnlyActiveOnes() throws Exception {
        technology("PubTechActive", true);
        technology("PubTechInactive", false);
        em.flush();

        mockMvc
            .perform(get("/api/public/technologies"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.[*].name").value(hasItem("PubTechActive")))
            .andExpect(jsonPath("$.[*].name").value(not(hasItem("PubTechInactive"))))
            .andExpect(jsonPath("$.[0].active").doesNotExist());
    }

    @Test
    void projectsHideArchivedAndSanitizeHtml() throws Exception {
        Technology java = technology("PubTechJava", true);
        Project visible = new Project()
            .title("Visible project")
            .slug("pub-visible")
            .summary("Summary")
            .contentHtml("<h2>Context</h2><script>alert(1)</script>")
            .status(ProjectStatus.COMPLETED)
            .featured(true)
            .technologieses(Set.of(java));
        Project archived = new Project()
            .title("Archived project")
            .slug("pub-archived")
            .summary("Summary")
            .status(ProjectStatus.ARCHIVED)
            .featured(false);
        em.persist(visible);
        em.persist(archived);
        em.flush();

        mockMvc
            .perform(get("/api/public/projects"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.[*].slug").value(hasItem("pub-visible")))
            .andExpect(jsonPath("$.[*].slug").value(not(hasItem("pub-archived"))))
            .andExpect(jsonPath("$.[?(@.slug == 'pub-visible')].contentHtml").value(hasItem("<h2>Context</h2>")))
            .andExpect(jsonPath("$.[?(@.slug == 'pub-visible')].technologies[0].name").value(hasItem("PubTechJava")));
    }

    @Test
    void articlesListOnlyPublishedAndFilter() throws Exception {
        Category devops = category("pub-devops");
        Category java = category("pub-java");
        Article published = article("pub-published", ArticleStatus.PUBLISHED, devops, Instant.parse("2026-01-01T00:00:00Z"), "<p>x</p>");
        Tag tag = new Tag().name("PubTag").slug("pub-tag");
        em.persist(tag);
        published.setTagses(Set.of(tag));
        article("pub-draft", ArticleStatus.DRAFT, devops, null, "<p>x</p>");
        article("pub-other", ArticleStatus.PUBLISHED, java, Instant.parse("2026-02-01T00:00:00Z"), "<p>x</p>");
        em.flush();

        mockMvc
            .perform(get("/api/public/articles?category=pub-devops&size=50"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.content[*].slug").value(hasItem("pub-published")))
            .andExpect(jsonPath("$.content[*].slug").value(not(hasItem("pub-draft"))))
            .andExpect(jsonPath("$.content[*].slug").value(not(hasItem("pub-other"))))
            .andExpect(jsonPath("$.content[0].tags[0].name").value("PubTag"))
            .andExpect(jsonPath("$.content[0].contentHtml").doesNotExist());

        mockMvc
            .perform(get("/api/public/articles?q=PUB-OTHER&size=50"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.content[*].slug").value(hasItem("pub-other")))
            .andExpect(jsonPath("$.content[*].slug").value(not(hasItem("pub-published"))));
    }

    @Test
    void articleBySlugReturnsNeighboursAndHidesDrafts() throws Exception {
        Category category = category("pub-neighbours");
        article("pub-first", ArticleStatus.PUBLISHED, category, Instant.parse("2001-01-01T00:00:00Z"), "<p>1</p>");
        article("pub-second", ArticleStatus.PUBLISHED, category, Instant.parse("2001-01-02T00:00:00Z"), "<p onclick=\"x()\">2</p>");
        article("pub-third", ArticleStatus.PUBLISHED, category, Instant.parse("2001-01-03T00:00:00Z"), "<p>3</p>");
        article("pub-hidden", ArticleStatus.DRAFT, category, null, "<p>4</p>");
        em.flush();

        mockMvc
            .perform(get("/api/public/articles/pub-second"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.contentHtml").value("<p>2</p>"))
            .andExpect(jsonPath("$.previous.slug").value("pub-first"))
            .andExpect(jsonPath("$.next.slug").value("pub-third"))
            .andExpect(jsonPath("$.contentMd").doesNotExist());

        mockMvc.perform(get("/api/public/articles/pub-hidden")).andExpect(status().isNotFound());
        mockMvc.perform(get("/api/public/articles/does-not-exist")).andExpect(status().isNotFound());
    }

    @Test
    void otherListsAnswerAnonymously() throws Exception {
        mockMvc.perform(get("/api/public/expertises")).andExpect(status().isOk());
        mockMvc.perform(get("/api/public/service-offerings")).andExpect(status().isOk());
        mockMvc.perform(get("/api/public/categories")).andExpect(status().isOk());
    }
}
