---
paths:
  - "**/*.java"
---
# Java 21

Pour le code custom uniquement (le code généré ne se modifie pas).

- Java 21 : `record` pour les DTO custom immuables (MapStruct les gère), `var` quand le type est évident, `switch` expressions et pattern matching `instanceof`, text blocks pour le JPQL long.
- Injection par constructeur et champs `private final`, comme le code généré. Jamais `@Autowired` sur un champ hors tests.
- `Optional` en retour de recherche ; jamais `optional.get()` sans test, préférer `map`/`orElseThrow`. Jamais `null` pour une collection : liste vide.
- Logs : `private static final Logger LOG = LoggerFactory.getLogger(X.class);`, placeholders `{}` (`LOG.debug("Request to get Article : {}", id)`), jamais `System.out` ni concaténation. Ne jamais logguer un mot de passe, un token ou une donnée personnelle (emails de `ContactMessage`, `NewsletterSubscription`).
- Exceptions : métier → `BadRequestAlertException` ou exception dédiée dans `web.rest.errors`/`service` ; ne pas avaler une exception (`catch` vide).
- `jakarta.*` (pas `javax.*`), Jackson 3 `tools.jackson.databind.*`.
- Formatage : Prettier (`prettier-plugin-java`, 4 espaces, 140 colonnes), appliqué par le hook `pre-commit` (lint-staged). Ne jamais contourner avec `--no-verify`.
- Checkstyle `nohttp` : pas d'URL `http://` dans le code ou la config (`https://`), sauf `// CHECKSTYLE:OFF` justifié.
