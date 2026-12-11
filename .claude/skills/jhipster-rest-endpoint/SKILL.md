---
name: jhipster-rest-endpoint
description: Ajouter un endpoint REST sur mesure dans blog-devalgas (web.rest.custom), avec règles de sécurité JWT, test d'intégration et appel depuis Vue. À utiliser pour toute nouvelle route /api.
---
# Ajouter un endpoint REST

Le code va dans les packages `custom` (règle `jhipster-custom-code`) ; exemple complet dans le skill `jhipster-custom-code`. Modèles de style : `web/rest/ArticleResource.java` et `src/test/java/com/devalgas/web/rest/ArticleResourceIT.java`.

## Backend

1. Logique dans `service.custom.<X>ServiceExt` (`@Service`, `@Transactional`), requêtes dans `repository.custom.<X>ExtRepository`, réponse en `service.dto.custom.<X>ExtDTO` si l'entité ne doit pas sortir telle quelle.
2. Contrôleur `web.rest.custom.<X>ExtResource` : `@RestController`, `@RequestMapping("/api/<ressource>")` (ou `/api/admin/...` pour admin), `LOG.debug("REST request to ... : {}", x)`, `@Valid @RequestBody`, erreurs `BadRequestAlertException(message, ENTITY_NAME, "errorKey")`, réponses `ResponseUtil.wrapOrNotFound(...)` / `HeaderUtil.createEntity*Alert(...)`. Ne pas reprendre une URL + méthode déjà mappée par le `*Resource` généré (Spring refuse les mappings ambigus au démarrage).
3. Sécurité : par défaut `/api/**` exige un JWT et `/api/admin/**` le rôle ADMIN. Rôle spécifique : `@PreAuthorize("hasAnyAuthority('ROLE_ADMIN')")`. Endpoint public : une ligne `requestMatchers(...).permitAll() // custom-hook` dans `SecurityConfiguration`, avant `requestMatchers("/api/**").authenticated()`.

## Test d'intégration

`src/test/java/com/devalgas/web/rest/custom/<X>ExtResourceIT.java` : `@IntegrationTest`, `@AutoConfigureMockMvc`, `@WithMockUser`, `MockMvc`, `tools.jackson.databind.ObjectMapper`. Couvrir le cas nominal, le 401/403 (`WithUnauthenticatedMockUser`) et un 400/404. Lancer seul : `./mvnw -ntp -Dskip.installnodenpm -Dskip.npm verify -Dit.test=<X>ExtResourceIT -Dtest=NONE -Dsurefire.failIfNoSpecifiedTests=false` (Docker requis).

## Frontend

Méthode dans `app/custom/entities/<x>/<x>-ext.service.ts` (qui `extends` le service généré), URL sans slash initial ; erreurs via `alertService.showHttpError(error.response)` ; spec Vitest avec `vi.spyOn(axios, 'get')`.
