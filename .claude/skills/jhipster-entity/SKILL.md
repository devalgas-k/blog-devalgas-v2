---
name: jhipster-entity
description: Créer ou modifier une entité JHipster (champ, relation, enum) dans blog-devalgas via devalgas.jdl et le générateur. À utiliser dès qu'on touche au modèle de domaine.
---
# Ajouter ou modifier une entité

Source du modèle : `devalgas.jdl` à la racine (configs par entité dans `.jhipster/*.json`, options globales dans `.yo-rc.json`). Le générateur (`generator-jhipster` 9.5.0, devDependency) produit l'entité JPA, le repository, le `*Resource`, le changelog Liquibase, les écrans Vue, le service TS, les routes, l'i18n `fr`/`en` et les tests. On ne modifie jamais ces fichiers à la main ensuite (règle `jhipster-custom-code`).

## Étapes

1. `git status` doit être propre, pour pouvoir relire le diff du générateur.
2. Modifier `devalgas.jdl` en suivant le style existant : commentaire `/** ... */` au-dessus de l'entité, validations (`required`, `maxlength`, `unique`, `pattern`), enums avec libellés (`VALUE ("Libellé")`, pas d'apostrophe droite `'` : utiliser `’`). Le JDL n'utilise aucune option `service`/`dto`/`paginate` : en ajouter une est un choix d'architecture à valider avec l'utilisateur.
3. Générer : `npx jhipster jdl devalgas.jdl` (ajouter `--skip-install` si `node_modules` est à jour). Le générateur demande pour chaque conflit : accepter pour les fichiers générés. Le code dans `custom/` n'est pas touché.
4. Relire le diff :
   - nouveau changelog `src/main/resources/config/liquibase/changelog/<date>_added_entity_<Entity>.xml` inclus dans `master.xml` ;
   - `createCache` dans `CacheConfiguration` ;
   - route dans `router/entities.ts`, `provide` dans `entities/entities.component.ts`, lien dans `entities-menu.vue` ;
   - `i18n/fr/<entity>.json` et `i18n/en/<entity>.json`.
   - les points d'ancrage `custom-hook` sont toujours présents (`git grep custom-hook`) ; les remettre sinon.
5. Vérifier (skill `jhipster-verify`) : `./npmw run backend:unit:test` et `./npmw test`.

## Base dev déjà remplie

Une entité modifiée régénère son changelog : son checksum change. En dev (H2 `target/h2db`), supprimer `target/h2db` pour repartir de zéro. Si une base contient des données à garder (prod), ne pas réécrire l'ancien changelog : ajouter un changelog incrémental dans `changelog/custom/` (skill `jhipster-liquibase`) et en parler à l'utilisateur avant de régénérer.
