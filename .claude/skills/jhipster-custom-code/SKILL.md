---
name: jhipster-custom-code
description: Personnaliser le code généré par JHipster dans blog-devalgas sans le modifier (Open/Closed) - ajouter logique, requêtes, endpoints, DTO, composants Vue, services TS ou routes dans les dossiers custom. À utiliser pour tout changement de comportement d'un écran ou d'une API générés.
---
# Étendre le code généré (exemples)

Convention : `.claude/rules/jhipster-custom-code.md`. Exemples sur l'entité `Article` ; lire d'abord les classes générées de l'entité réelle et adapter les noms.

## Backend

Requêtes : `repository/custom/ArticleExtRepository.java`
```java
package com.devalgas.repository.custom;

@Repository
public interface ArticleExtRepository extends JpaRepository<Article, Long> {
    Optional<Article> findOneBySlugAndStatus(String slug, ArticleStatus status);
}
```

Logique : `service/custom/ArticleServiceExt.java`
```java
package com.devalgas.service.custom;

@Service
@Transactional(readOnly = true)
public class ArticleServiceExt {

    private static final Logger LOG = LoggerFactory.getLogger(ArticleServiceExt.class);

    private final ArticleExtRepository articleExtRepository;
    private final ArticleExtMapper articleExtMapper;

    public ArticleServiceExt(ArticleExtRepository articleExtRepository, ArticleExtMapper articleExtMapper) {
        this.articleExtRepository = articleExtRepository;
        this.articleExtMapper = articleExtMapper;
    }

    public Optional<ArticleExtDTO> findPublishedBySlug(String slug) {
        LOG.debug("Request to get published Article : {}", slug);
        return articleExtRepository.findOneBySlugAndStatus(slug, ArticleStatus.PUBLISHED).map(articleExtMapper::toDto);
    }
}
```

DTO + mapper : `service/dto/custom/ArticleExtDTO.java`, `service/mapper/custom/ArticleExtMapper.java`
```java
public class ArticleExtDTO implements Serializable {
    private Long id;
    private String title;
    private String slug;
    private String contentHtml;
    private String categoryName;
    // getters / setters
}

@Mapper(componentModel = "spring")
public interface ArticleExtMapper {
    @Mapping(target = "categoryName", source = "category.name")
    ArticleExtDTO toDto(Article article);
}
```

Endpoint : `web/rest/custom/ArticleExtResource.java` (URL non mappée par `ArticleResource`)
```java
@RestController
@RequestMapping("/api/articles")
public class ArticleExtResource {

    private static final Logger LOG = LoggerFactory.getLogger(ArticleExtResource.class);
    private final ArticleServiceExt articleServiceExt;

    public ArticleExtResource(ArticleServiceExt articleServiceExt) {
        this.articleServiceExt = articleServiceExt;
    }

    @GetMapping("/by-slug/{slug}")
    public ResponseEntity<ArticleExtDTO> getPublishedBySlug(@PathVariable("slug") String slug) {
        LOG.debug("REST request to get published Article : {}", slug);
        return ResponseUtil.wrapOrNotFound(articleServiceExt.findPublishedBySlug(slug));
    }
}
```
Endpoint public : ajouter dans `SecurityConfiguration`, avant `requestMatchers("/api/**").authenticated()` :
`.requestMatchers(HttpMethod.GET, "/api/articles/by-slug/**").permitAll() // custom-hook`

Test : `src/test/java/com/devalgas/web/rest/custom/ArticleExtResourceIT.java`, sur le modèle de `ArticleResourceIT` (`@IntegrationTest`, `@AutoConfigureMockMvc`, `@WithMockUser`, données créées avec `ArticleResourceIT.createEntity(em)`).

Modifier un CRUD généré (ex. remplir `slug` à la création) : impossible sans couche service. Proposer à l'utilisateur d'ajouter `service Article with serviceClass` au JDL et de régénérer, puis :
```java
@Service
@Primary
@Transactional
public class ArticleServiceExt extends ArticleService { /* @Override save(...) puis super.save(...) */ }
```

## Frontend

Service : `app/custom/entities/article/article-ext.service.ts`
```ts
import axios from 'axios';

import ArticleService from '@/entities/article/article.service';

export default class ArticleExtService extends ArticleService {
  async findBySlug(slug: string): Promise<any> {
    const res = await axios.get(`api/articles/by-slug/${slug}`);
    return res.data;
  }
}
```

Composant : `app/custom/entities/article/article-details-ext.component.ts`
```ts
import { defineComponent, ref } from 'vue';

import ArticleDetails from '@/entities/article/article-details.component';

export default defineComponent({
  name: 'ArticleDetailsExt',
  extends: ArticleDetails,
  setup(props, ctx) {
    const base = (ArticleDetails as any).setup(props, ctx); // logique générée réutilisée
    const showToc = ref(true);
    return { ...base, showToc };
  },
});
```
`article-details-ext.vue` : copie du template de `article-details.vue` + blocs custom, terminé par `<script lang="ts" src="./article-details-ext.component.ts"></script>`. Spec `article-details-ext.component.spec.ts` sur le modèle de `article-details.component.spec.ts`.

Routes : `app/custom/router/index.ts`
```ts
import type { Router } from 'vue-router';

import { Authority } from '@/shared/jhipster/constants';

const ArticleDetailsExt = () => import('@/custom/entities/article/article-details-ext.vue');

export function registerCustomRoutes(router: Router) {
  // même nom que la route générée => la remplace
  router.addRoute({ path: '/article/:articleId/view', name: 'ArticleView', component: ArticleDetailsExt, meta: { authorities: [Authority.USER] } });
}
```
Point d'ancrage dans `app/router/index.ts`, avant `export default router;` :
```ts
import { registerCustomRoutes } from '@/custom/router'; // custom-hook
registerCustomRoutes(router); // custom-hook
```
(Remonter l'`import` en tête de fichier si ESLint l'exige.) Recopier `path` et `meta` depuis `router/entities.ts`.

i18n : `src/main/webapp/i18n/fr/custom.json` (et `en/custom.json`) : `{ "custom": { "article": { "toc": "Sommaire" } } }`, utilisé par `t$('custom.article.toc')`.

## Vérifier

`./npmw run lint`, `./npmw test`, `./npmw run backend:unit:test` (skill `jhipster-verify`). Après une régénération : `git grep custom-hook` pour vérifier que les points d'ancrage sont toujours là.
