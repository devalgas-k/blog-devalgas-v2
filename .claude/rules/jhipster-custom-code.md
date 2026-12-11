# Code généré vs code custom (règle prioritaire)

Appliquer SOLID, surtout **Open/Closed** : on étend le code JHipster, on ne le modifie pas. Presque tout le dépôt est généré et serait écrasé à la prochaine génération.

## Interdit de modifier à la main

Tout fichier produit par JHipster, c.-à-d. tout ce qui n'est pas dans un dossier `custom` : entités (`domain/`), repositories, `*Resource`, DTO, mappers, config, tests générés, et côté Vue les `.vue`, `.component.ts`, `.service.ts`, `.model.ts`, `router/*.ts`, `i18n/*/<entité>.json`, ainsi que les changelogs Liquibase générés. Une entité ne change que par `devalgas.jdl` + `npx jhipster jdl devalgas.jdl` (skill `jhipster-entity`).

## Où va le code custom (seuls fichiers modifiables)

| Type | Emplacement | Nommage |
|---|---|---|
| Java, par couche | `com.devalgas.<couche>.custom` : `service.custom`, `service.dto.custom`, `service.mapper.custom`, `repository.custom`, `web.rest.custom` | suffixe `Ext` : `ArticleServiceExt`, `ArticleExtDTO`, `ArticleExtMapper`, `ArticleExtRepository`, `ArticleExtResource` |
| Tests Java | même package sous `src/test/java` | `ArticleServiceExtTest`, `ArticleExtResourceIT` |
| Vue / TS | `src/main/webapp/app/custom/`, en miroir de `app/` (ex. `custom/entities/article/`) | suffixe `-ext` : `article-details-ext.vue`, `article-details-ext.component.ts`, `article-ext.service.ts` |
| Routes custom | `src/main/webapp/app/custom/router/index.ts` | nom `...Ext`, ou nom exact de la route générée à remplacer |
| i18n custom | `src/main/webapp/i18n/{fr,en}/custom.json` (fusionné automatiquement par `fr.js`/`en.js`) | clés sous `custom.` |
| Liquibase manuel | `src/main/resources/config/liquibase/changelog/custom/` | `<AAAAMMJJHHmmss>_<description>.xml` |

## Comment étendre

Les entités générées n'ont ni service ni DTO : `ArticleResource` appelle directement `ArticleRepository` et expose l'entité.
- Nouvelle logique métier : `service.custom.ArticleServiceExt` (nouvelle classe qui utilise le repository généré).
- Nouvelles requêtes : `repository.custom.ArticleExtRepository extends JpaRepository<Article, Long>` (ne pas étendre `ArticleRepository`, cela créerait un second bean du même type).
- Nouveaux endpoints : `web.rest.custom.ArticleExtResource`, sur des URLs non mappées par le `*Resource` généré.
- Autre forme de réponse : `ArticleExtDTO` + mapper MapStruct `ArticleExtMapper`.
- Changer le comportement d'un CRUD généré : il faut d'abord une couche service générée (`service Article with serviceClass` dans le JDL, régénération), puis `@Service @Primary class ArticleServiceExt extends ArticleService`. **Demander à l'utilisateur avant de toucher au JDL.**
- Composant Vue : `defineComponent({ extends: ArticleDetails, setup(props, ctx) { const base = ArticleDetails.setup(props, ctx); return { ...base, ... } } })` + son propre `.vue`.
- Service TS : `class ArticleExtService extends ArticleService`.
- Route : `router.addRoute({ name: 'ArticleView', ... })` dans `custom/router` remplace la route générée du même nom.

Exemples complets : skill `jhipster-custom-code`.

## Points d'ancrage (seules retouches tolérées dans des fichiers générés)

Une retouche minimale marquée `// custom-hook` (ou `<!-- custom-hook -->`), à remettre si une régénération l'efface :
- `app/router/index.ts` : `registerCustomRoutes(router)` ;
- `config/liquibase/master.xml` : `<include>` des changelogs `changelog/custom/` ;
- `config/SecurityConfiguration.java` : `requestMatchers(...).permitAll()` pour un endpoint custom public ;
- `core/jhi-navbar/jhi-navbar.vue` : lien de menu vers une page custom.
- `config/ApplicationProperties.java` : classe imbriquée de propriétés métier (préfixe `application`), au-dessus des needles.

Toute autre modification d'un fichier généré : demander d'abord à l'utilisateur.
