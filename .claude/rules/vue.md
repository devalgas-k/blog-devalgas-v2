---
paths:
  - "src/main/webapp/**/*.vue"
  - "src/main/webapp/**/*.ts"
---
# Vue 3 + TypeScript

Pour le code custom (`app/custom/`) ; la règle `jhipster-custom-code.md` prime.

- Même style que le généré : `defineComponent` + `setup()` dans un `.component.ts` séparé, template dans le `.vue`. Ne pas passer à `<script setup>` : `extends` d'un composant généré en a besoin et la cohérence prime.
- Imports de types : `import { type IArticle } from '@/shared/model/article.model'` (règle ESLint `consistent-type-imports`). Alias `@/`.
- État : `ref`/`computed` local ; état partagé → store Pinia dans `app/custom/store/` sur le modèle de `shared/config/store/account-store.ts`.
- Asynchrone : `async/await` + `try/catch` + `alertService.showHttpError(error.response)` ; pas de `.then` imbriqués dans le code custom.
- Sécurité : `v-html` seulement sur du contenu de confiance. `Article.contentHtml` doit être assaini côté serveur avant stockage, ou côté client avant affichage ; ne jamais injecter une saisie utilisateur brute.
- UI : composants `bootstrap-vue-next` (`b-button`, `b-alert`, `b-modal`…) et classes Bootstrap 5 / Bootswatch `solar` ; icônes `font-awesome-icon`. Pas de nouvelle librairie UI sans accord.
- Textes : toujours `t$('custom....')`, clés dans `i18n/fr/custom.json` et `i18n/en/custom.json`.
- Tests Vitest : `shallowMount`, `vi.spyOn(axios, 'get')` ou stub du service injecté via `global.provide`, sur le modèle des `*.component.spec.ts` générés.
- Formatage : Prettier (2 espaces, 140 colonnes, quotes simples, `arrowParens: avoid`) puis `./npmw run lint`.
