---
name: jhipster-verify
description: Lancer les bons tests, lint et builds de blog-devalgas (Maven, Vitest, ESLint, Prettier, e2e) selon ce qui a changé. À utiliser avant de déclarer une modification terminée.
---
# Vérifier une modification

Toujours passer par les wrappers `./mvnw` et `./npmw`. Choisir selon les fichiers modifiés, du plus rapide au plus lent.

| Changement | Commande |
|---|---|
| Formatage (tout fichier) | `./npmw run prettier:check` (corriger : `./npmw run prettier:format`) |
| Front `src/main/webapp/**` | `./npmw run lint` puis `./npmw test` (Vitest + couverture) |
| Un seul spec front | `./npmw run vitest -- --run <chemin>.spec.ts` |
| Back `src/main/java/**` ou Liquibase | `./npmw run backend:unit:test` (Surefire `*Test` + Failsafe `*IT`, ArchUnit inclus) |
| Une seule classe de test Java | `./mvnw -ntp -Dskip.installnodenpm -Dskip.npm verify -Dtest=<Classe>Test -Dsurefire.failIfNoSpecifiedTests=false` (pour un IT : `-Dit.test=<Classe>IT -Dtest=NONE`) |
| Checkstyle (nohttp) | `./npmw run backend:nohttp:test` |
| Build complet prod | `./npmw run java:jar:prod` |

Prérequis : les `*IT` démarrent PostgreSQL par Testcontainers, donc Docker doit tourner. Sans Docker, le dire plutôt que de conclure que le code est cassé.

Lancer l'app : `./npmw run backend:start` (back seul, profil dev, H2) + `./npmw start` (Vite, port 9000) ; ou `./npmw run app:start` (back + front construit). Base PostgreSQL locale : `./npmw run docker:db:up`.

E2E Playwright (lent, seulement si demandé ou si un parcours UI change) : app démarrée puis `./npmw run e2e:headless`.

Après un échec, ne relancer que le test qui échoue. Rapporter le résultat réel (commande, nombre de tests, erreurs).
