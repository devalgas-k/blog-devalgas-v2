---
name: jhipster-how-it-works
description: Comprendre comment JHipster fonctionne dans blog-devalgas - générateur, JDL, fichiers générés contre fichiers custom, needles, couches back et front, cycle de régénération. À lire avant une première intervention sur le projet ou quand on se demande où mettre du code.
---
# Comment JHipster fonctionne dans ce projet

## Le principe

JHipster est un générateur de code (Yeoman). Il a produit l'application de départ, puis une entité complète à partir de chaque bloc du JDL. Le code généré est un point de départ standard que le générateur peut **réécrire** à chaque lancement : c'est pour ça qu'on n'y touche pas et qu'on étend à côté (règle `jhipster-custom-code`).

## Les fichiers qui pilotent la génération

| Fichier | Rôle |
|---|---|
| `.yo-rc.json` | Options de l'application : monolithe, JWT, Maven, Vue (thème `solar`), ehcache, H2 disque en dev, PostgreSQL en prod, `fr` natif + `en`, tests gatling/cucumber/cypress/playwright, `jhipsterVersion` 9.5.0, liste des entités. |
| `devalgas.jdl` | Modèle de domaine : 11 entités, enums, relations, validations. Aucune option `service`/`dto`/`paginate`. |
| `.jhipster/<Entity>.json` | État de chaque entité tel que le générateur l'a appliqué (mis à jour à chaque `npx jhipster jdl`). |
| `package.json` | `generator-jhipster` 9.5.0 en devDependency : commande `npx jhipster`. |

## Ce qu'une entité génère (ex. `Article`)

- Back : `domain/Article.java` (+ enum `domain/enumeration/ArticleStatus`), `repository/ArticleRepository.java`, `web/rest/ArticleResource.java` (CRUD `/api/articles`, appelle le repository directement, expose l'entité), changelog `liquibase/changelog/<date>_added_entity_Article.xml` (+ `_constraints_` pour les clés étrangères), données factices `liquibase/fake-data/`, cache dans `CacheConfiguration`, tests `ArticleResourceIT`, `domain/ArticleTest`, `ArticleTestSamples`, `ArticleAsserts`.
- Front : `entities/article/` (`article.vue` liste, `article-details.vue`, `article-update.vue`, chacun avec `.component.ts` et `.spec.ts`, plus `article.service.ts`), `shared/model/article.model.ts`, routes `Article`/`ArticleCreate`/`ArticleEdit`/`ArticleView` dans `router/entities.ts`, `provide('articleService', …)` dans `entities/entities.component.ts`, lien dans `entities-menu.vue`, traductions `i18n/{fr,en}/article.json`.

## Les needles

Les commentaires `// jhipster-needle-...` (router, menu, `master.xml`, `CacheConfiguration`, `entities.component.ts`, navbar) indiquent au générateur où insérer le code d'une nouvelle entité. Les supprimer casse la génération suivante.

## Couches

- Back (`com.devalgas`) : `web.rest` → `service` → `repository` → `domain`, plus `security` et `config`. Contrôlé par `TechnicalStructureTest` (ArchUnit). Sécurité JWT stateless : `POST /api/authenticate` renvoie un token HS512, le front l'envoie en `Authorization: Bearer`.
- Front (`src/main/webapp/app`) : `entities/` (écrans CRUD générés), `admin/`, `account/`, `core/` (home, navbar, erreurs), `shared/` (alertes, config axios, stores Pinia, modèles), `router/`, `locale/`. `main.ts` monte l'app et vérifie `meta.authorities` à chaque navigation.
- Base : Liquibase applique `master.xml` au démarrage (H2 `target/h2db` en dev avec contexts `dev, faker`, PostgreSQL en prod et dans les IT via Testcontainers).

## Généré contre custom

| Généré (lecture seule) | Custom (modifiable) |
|---|---|
| tout ce qui précède | `com.devalgas.<couche>.custom.*Ext`, `app/custom/**/*-ext.*`, `app/custom/router/`, `i18n/*/custom.json`, `liquibase/changelog/custom/` |

Le générateur ne connaît pas les dossiers `custom` et ne les touche jamais.

## Cycle de régénération

1. Modifier `devalgas.jdl` → `npx jhipster jdl devalgas.jdl` (skill `jhipster-entity`).
2. Accepter les écrasements des fichiers générés, relire le diff.
3. Vérifier que les lignes `custom-hook` sont toujours là (`git grep custom-hook`) et que le code custom compile toujours (une entité renommée casse les `Ext`).
4. `./npmw run backend:unit:test` et `./npmw test` (skill `jhipster-verify`).

Mise à jour de version JHipster : `npx jhipster upgrade` ; même vigilance sur les `custom-hook`.
