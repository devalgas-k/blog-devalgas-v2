# Qualité du code

S'applique au code custom ; la règle `jhipster-custom-code.md` prime (on ne « corrige » jamais un fichier généré). Outils déjà en place, ne pas en ajouter d'autres sans accord :

| Outil | Ce qu'il vérifie | Commande |
|---|---|---|
| Prettier (+ lint-staged au `pre-commit`) | formatage Java/TS/Vue/JSON/YAML/MD | `./npmw run prettier:check` |
| ESLint (`eslint.config.ts`) | TS/Vue, dont `consistent-type-imports`, règles Vue | `./npmw run lint` |
| ArchUnit (`TechnicalStructureTest`) | dépendances entre couches | inclus dans `./npmw run backend:unit:test` |
| Checkstyle nohttp | aucune URL `http://` | `./npmw run backend:nohttp:test` |
| Modernizer (phase `package`) | API Java dépassées | `./mvnw -ntp verify -DskipTests` |
| JaCoCo + Vitest coverage | couverture back / front | `backend:unit:test` puis `target/site/jacoco*`, `./npmw test` |
| SonarQube (`sonar-project.properties`) | bugs, code smells, duplication, hotspots sécurité | skill `code-quality-check` |

Attentes pour tout code custom livré :
- zéro erreur ESLint/Prettier, ArchUnit vert, aucun nouveau problème Sonar bloquant ou critique ;
- chaque classe/composant custom a son test (`*Test`/`*IT`/`*.spec.ts`) ; viser au moins 80 % de couverture sur le code custom, sans tests vides écrits pour le chiffre ;
- méthodes courtes (complexité cognitive Sonar ≤ 15), pas de duplication, pas de code mort ni de `TODO` sans ticket, pas de `console.log`/`System.out` ;
- ne pas désactiver une règle (`eslint-disable`, `@SuppressWarnings`, `// NOSONAR`, `CHECKSTYLE:OFF`) sans une justification en commentaire et l'accord de l'utilisateur. Les exclusions de `sonar-project.properties` sont générées : ne pas en ajouter pour masquer un problème du code custom.
