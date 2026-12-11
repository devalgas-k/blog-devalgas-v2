---
name: jhipster-liquibase
description: Écrire une migration Liquibase à la main dans blog-devalgas (index, contrainte, données, migration incrémentale) dans changelog/custom. À utiliser pour tout changement de base qui ne passe pas par le générateur d'entité.
---
# Changement Liquibase manuel

Bases cibles : H2 (dev) et PostgreSQL (prod, tests Testcontainers). Un changement de colonne d'une entité générée passe d'abord par `devalgas.jdl` (skill `jhipster-entity`) ; ce skill couvre ce que le générateur ne fait pas.

## Étapes

1. Ne jamais modifier un changeset existant, ni un changelog généré. Créer `src/main/resources/config/liquibase/changelog/custom/<AAAAMMJJHHmmss>_<description>.xml` (horodatage UTC courant).
2. Squelette :
   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <databaseChangeLog
       xmlns="http://www.liquibase.org/xml/ns/dbchangelog"
       xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
       xsi:schemaLocation="http://www.liquibase.org/xml/ns/dbchangelog http://www.liquibase.org/xml/ns/dbchangelog/dbchangelog-latest.xsd">

       <changeSet id="<AAAAMMJJHHmmss>-1" author="<auteur>">
           <createIndex indexName="idx_article_published_at" tableName="article">
               <column name="published_at"/>
           </createIndex>
       </changeSet>
   </databaseChangeLog>
   ```
   Lire le changelog généré de l'entité pour les vrais noms de table et colonnes (snake_case ; tables JHipster préfixées `jhi_`). Types : `${datetimeType}`, `${clobType}`, `${blobType}`, `${uuidType}`, `${floatType}`, `${timeType}`, `${now}`.
3. Données : CSV dans `data/`, séparateur `;`, `<loadData file="config/liquibase/data/x.csv" separator=";" tableName="..." usePreparedStatements="true">`. Factices : `context="faker"` ; tests : `context="test"`.
4. Inclure dans `master.xml`, au-dessus du needle adapté (`add-changelog`, `add-constraints-changelog` ou `add-incremental-changelog`) :
   ```xml
   <include file="config/liquibase/changelog/custom/<fichier>.xml" relativeToChangelogFile="false"/> <!-- custom-hook -->
   ```
5. Vérifier : `./npmw run backend:unit:test` (Liquibase tourne sur PostgreSQL dans les IT) ; `./npmw run backend:start` applique la migration sur H2.
