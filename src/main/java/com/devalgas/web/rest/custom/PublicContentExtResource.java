package com.devalgas.web.rest.custom;

import com.devalgas.service.custom.PublicContentServiceExt;
import com.devalgas.service.dto.custom.PublicArticleExtDTO;
import com.devalgas.service.dto.custom.PublicArticleSummaryExtDTO;
import com.devalgas.service.dto.custom.PublicCategoryExtDTO;
import com.devalgas.service.dto.custom.PublicExpertiseExtDTO;
import com.devalgas.service.dto.custom.PublicPageExtDTO;
import com.devalgas.service.dto.custom.PublicProjectExtDTO;
import com.devalgas.service.dto.custom.PublicServiceOfferingExtDTO;
import com.devalgas.service.dto.custom.PublicTechnologyExtDTO;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/**
 * Public, read-only content of the portfolio and the blog (no authentication).
 */
@RestController
@RequestMapping("/api/public")
public class PublicContentExtResource {

    private final PublicContentServiceExt publicContentService;

    public PublicContentExtResource(PublicContentServiceExt publicContentService) {
        this.publicContentService = publicContentService;
    }

    @GetMapping("/technologies")
    public List<PublicTechnologyExtDTO> getTechnologies() {
        return publicContentService.findTechnologies();
    }

    @GetMapping("/expertises")
    public List<PublicExpertiseExtDTO> getExpertises() {
        return publicContentService.findExpertises();
    }

    @GetMapping("/service-offerings")
    public List<PublicServiceOfferingExtDTO> getServiceOfferings() {
        return publicContentService.findServiceOfferings();
    }

    @GetMapping("/projects")
    public List<PublicProjectExtDTO> getProjects() {
        return publicContentService.findProjects();
    }

    @GetMapping("/categories")
    public List<PublicCategoryExtDTO> getCategories() {
        return publicContentService.findCategories();
    }

    @GetMapping("/articles")
    public PublicPageExtDTO<PublicArticleSummaryExtDTO> getArticles(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) String category,
        @RequestParam(required = false) String q
    ) {
        return publicContentService.findArticles(page, size, category, q);
    }

    @GetMapping("/articles/{slug}")
    public PublicArticleExtDTO getArticle(@PathVariable String slug) {
        return publicContentService.findArticle(slug).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }
}
