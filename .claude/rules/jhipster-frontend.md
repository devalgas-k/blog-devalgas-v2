---
paths:
  - "src/main/webapp/**"
---
# Frontend Vue 3 (JHipster)

Rappel : code généré intouchable, code custom dans `app/custom/` (voir `jhipster-custom-code.md`).

- Chaque écran = 3 fichiers : `foo.vue` (template, finit par `<script lang="ts" src="./foo.component.ts"></script>`), `foo.component.ts` (`defineComponent({ name, setup() {...} })`) et `foo.component.spec.ts` (Vitest + `@vue/test-utils`).
- Services HTTP : classes `foo.service.ts` avec `axios` et une URL relative sans slash initial (`const baseApiUrl = 'api/articles'`). Le token JWT et `SERVER_API_URL` sont ajoutés par `shared/config/axios-interceptor.ts`.
- Injection des services d'entité : `provide('articleService', () => new ArticleService())` dans `entities/entities.component.ts`, puis `const articleService = inject('articleService', () => new ArticleService())` et appel `articleService().find(id)` (c'est une fabrique). Alertes : `inject('alertService', () => useAlertService(), true)` puis `alertService.showHttpError(error.response)`.
- Routes : `router/entities.ts` (enfants de `/`, chemins relatifs `article/:articleId/view`, noms `Article`, `ArticleCreate`, `ArticleEdit`, `ArticleView`), `router/admin.ts`, `router/account.ts`, `router/pages.ts`. Accès via `meta: { authorities: [Authority.USER] }`, contrôlé dans `main.ts`.
- i18n : tout texte visible via `t$` (`useI18n().t`) ; clé ajoutée dans `i18n/fr/` **et** `i18n/en/`. Clés générées : `blogDevalgasApp.<entité>.*`.
- Modèles : `shared/model/*.model.ts`. Alias `@/` = `src/main/webapp/app/`.
- Ne pas retirer les commentaires `jhipster-needle-*`.
