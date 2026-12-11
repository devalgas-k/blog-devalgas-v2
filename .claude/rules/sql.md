---
paths:
  - "src/main/java/**/repository/**"
  - "src/main/resources/config/liquibase/**"
  - "**/*.sql"
---
# SQL, JPA et PostgreSQL

- Bases : PostgreSQL (prod ; image `postgres:18.7` dans les tests) et H2 (dev). Écrire du SQL portable ou du JPQL ; une requête native spécifique PostgreSQL doit être testée par un `*IT` (pas seulement en dev H2).
- Nommage en base : snake_case (`published_at`, `category_id`), tables JHipster préfixées `jhi_`. Schéma géré uniquement par Liquibase (jamais `ddl-auto`).
- Requêtes custom dans `repository.custom.<X>ExtRepository` (jamais dans le repository généré). Dérivées (`findOneBySlug`) si simples, sinon `@Query` JPQL avec paramètres nommés `:slug` + `@Param`. Jamais de concaténation de chaînes dans une requête (injection SQL).
- N+1 : suivre le modèle généré `ArticleRepository` : `left join fetch` pour les ManyToOne (`article.category`), et pour les ManyToMany (`tags`) le pattern `*RepositoryWithBagRelationships` (deux requêtes) plutôt que plusieurs `join fetch` de collections. Alternative : `@EntityGraph(attributePaths = "category")`.
- Pagination : `Page<X> f(Pageable)` avec une `countQuery` explicite dès qu'il y a un `join fetch`.
- Projections (interface ou `record`) pour les listes publiques qui n'ont pas besoin de l'entité entière (ex. ne pas charger `contentHtml` pour une liste d'articles).
- Index : toute colonne filtrée ou triée souvent (`status`, `published_at`, clés étrangères) mérite un index via un changelog `changelog/custom/` (skill `jhipster-liquibase`). `slug` est déjà `unique`.
- Dates : `Instant` stocké en UTC (`hibernate.jdbc.time_zone: UTC`). Batch : `hibernate.jdbc.batch_size: 25`, préférer `saveAll`.
