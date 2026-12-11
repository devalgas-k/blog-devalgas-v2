---
paths:
  - "src/main/java/**"
  - "src/main/resources/config/**"
  - "src/test/java/**"
---
# Spring Boot 4.2

Pour le code custom uniquement ; la règle `jhipster-custom-code.md` prime.

- Profils : `dev` (H2, `application-dev.yml`), `prod` (PostgreSQL), `tls`, `api-docs`, `e2e`, `secret-samples` (valeurs d'exemple, jamais en vraie prod). Profil par défaut du build : `prod` (`package.json` → `config.default_environment`).
- Secrets : jamais en clair dans un `.yml` commité. En prod, variables d'environnement Spring (`SPRING_DATASOURCE_PASSWORD`, `JHIPSTER_SECURITY_AUTHENTICATION_JWT_BASE64_SECRET`, …). Signaler à l'utilisateur tout secret trouvé dans le dépôt.
- Propriétés métier : une valeur isolée → `@Value("${application.xxx}")` ; un groupe → classe imbriquée dans `config/ApplicationProperties` (préfixe `application`), au-dessus des needles `jhipster-needle-application-properties-*`, marquée `// custom-hook`. Ne pas créer d'autre classe `@ConfigurationProperties` dans `config` : ArchUnit interdit aux autres couches d'appeler `config` (seule `ApplicationProperties` est exemptée).
- Transactions : `@Transactional` sur les services custom ; `@Transactional(readOnly = true)` pour la lecture. `spring.jpa.open-in-view: false` : tout chargement lazy doit se faire dans la transaction, sinon `LazyInitializationException` (voir skill `spring-jpa-query`).
- Validation : `@Valid` sur les `@RequestBody`, contraintes `jakarta.validation` sur les DTO custom.
- Actuator sous `/management` (health/info/prometheus publics, le reste ADMIN). Swagger UI avec le profil `api-docs`.
- Async : `@Async` est configuré (`AsyncConfiguration`) ; les tests utilisent `AsyncSyncConfiguration`.
- Tests : tranche minimale qui suffit (test unitaire Mockito avant `@IntegrationTest`), `@IntegrationTest` démarre tout le contexte + PostgreSQL Testcontainers.
