---
paths:
  - "src/main/java/**"
  - "src/test/java/**"
---
# Backend Spring Boot (JHipster)

Rappel : code généré intouchable, code custom dans `com.devalgas.<couche>.custom` (voir `jhipster-custom-code.md`).

- Packages sous `com.devalgas` : `domain` (entités JPA), `repository` (`JpaRepository`), `service` (+ `dto`, `mapper`, seulement pour User aujourd'hui), `web/rest` (`*Resource`), `web/rest/errors`, `security`, `config`. Les dépendances autorisées sont vérifiées par `TechnicalStructureTest` (ArchUnit) : `web` → `service`/`repository`/`security`/`domain`, jamais l'inverse ; rien n'appelle `config`. Un sous-package `custom` appartient à la couche de son parent.
- Les `*Resource` d'entités générés sont `@Transactional(rollbackFor = Exception.class)` et utilisent le repository directement.
- Style des contrôleurs : `@RestController`, `@RequestMapping("/api/...")`, `private static final Logger LOG`, `ENTITY_NAME` + `applicationName` (`@Value("${jhipster.clientApp.name:blogDevalgas}")`), `ResponseUtil.wrapOrNotFound(...)`, `HeaderUtil.createEntity*Alert(...)` (`tech.jhipster.web.util`). Erreurs : `BadRequestAlertException(message, ENTITY_NAME, errorKey)`, converties en Problem Details par `ExceptionTranslator`.
- Sécurité : JWT HS512 (`SecurityUtils.JWT_ALGORITHM`) signé avec `jhipster.security.authentication.jwt.base64-secret`, rôles dans le claim `auth`, STATELESS, CSRF désactivé. `SecurityConfiguration` : `/api/admin/**` = ADMIN, `/api/**` = authentifié, routes publiques listées explicitement. Contrôle fin : `@PreAuthorize("hasAnyAuthority('ROLE_ADMIN')")` / `AuthoritiesConstants`. Utilisateur courant : `SecurityUtils.getCurrentUserLogin()`.
- Jackson 3 : `tools.jackson.databind.ObjectMapper` ; annotations `com.fasterxml.jackson.annotation.*`.
- Tests : `*IT.java` = intégration (`@IntegrationTest`, `@AutoConfigureMockMvc`, `@WithMockUser`), PostgreSQL par Testcontainers (Docker requis) ; `*Test.java` = unitaire. Helpers : `web/rest/TestUtil`, `domain/*Asserts`, `domain/*TestSamples`.
