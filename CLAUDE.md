## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:

- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## JHipster (blog-devalgas)

Application JHipster 9.5.0 (monolithe) : Spring Boot 4.2 / Java 21 sous `src/main/java/com/devalgas`, Vue 3 + Vite + Pinia + bootstrap-vue-next sous `src/main/webapp/app`, auth JWT stateless, Liquibase, H2 fichier en dev, PostgreSQL en prod et dans les tests (Testcontainers). Langues : `fr` (native) et `en`. Modèle de domaine : `devalgas.jdl` (11 entités, sans couche service ni DTO).

- **Règle prioritaire** : ne jamais modifier un fichier généré par JHipster ; étendre dans les dossiers `custom` (SOLID, Open/Closed). Voir `.claude/rules/jhipster-custom-code.md` et le skill `jhipster-custom-code`.
- Toujours `./mvnw` et `./npmw` (wrappers), jamais `mvn`/`npm` globaux.
- Ne jamais supprimer ni déplacer un commentaire `jhipster-needle-*`.
- Entité, champ ou relation : uniquement via `devalgas.jdl` + générateur (skill `jhipster-entity`).
- Ne jamais modifier un changeset Liquibase déjà appliqué (skill `jhipster-liquibase`).
- Couches vérifiées par ArchUnit (`TechnicalStructureTest`).
- Principes recommandés (KISS, YAGNI, TDD, BDD, DDD, design patterns, clean code) : `.claude/rules/engineering-principles.md`, toujours après la règle générée/custom.
- Règles par zone dans `.claude/rules/` ; skills : `jhipster-how-it-works` (à lire en premier), `jhipster-custom-code`, `jhipster-entity`, `jhipster-liquibase`, `jhipster-rest-endpoint`, `jhipster-verify`, `spring-jpa-query`, `vue-custom-page`, `cicd-github-actions`, `code-quality-check`, `security-audit`.
- Qualité et sécurité (toujours actives) : `.claude/rules/code-quality.md`, `.claude/rules/security.md`.
- Rules techniques (chargées selon les fichiers) : `java.md`, `spring-boot.md`, `sql.md`, `vue.md`, `cicd.md`.
