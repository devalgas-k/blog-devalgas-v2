# Sécurité et vulnérabilités

Toujours actif. Ne jamais affaiblir la sécurité générée ; tout changement de `SecurityConfiguration` se limite aux `custom-hook` et se signale à l'utilisateur.

- **Authentification** : JWT HS512, claim `auth`, STATELESS. Ne pas stocker d'autre donnée sensible dans le token. Nouveaux endpoints authentifiés par défaut (`/api/**`) ; un `permitAll()` doit être justifié (lecture publique du blog, formulaire de contact, inscription newsletter) et limité à la méthode HTTP nécessaire (`HttpMethod.GET`).
- **Autorisation** : vérifier côté serveur (`@PreAuthorize`, `SecurityUtils`), jamais seulement via `meta.authorities` côté Vue. Pas d'IDOR : un utilisateur ne lit ou ne modifie que ce qui lui appartient.
- **Entrées** : `@Valid` + contraintes `jakarta.validation` sur toute entrée ; endpoints publics d'écriture (`ContactMessage`, `NewsletterSubscription`) → validation stricte, taille max, et ne jamais renvoyer l'entité complète.
- **Injection** : requêtes paramétrées uniquement (JPQL `:param`), jamais de concaténation ; pas de `Runtime.exec`, pas de chemin de fichier construit depuis une saisie (`coverPath`).
- **XSS** : `v-html` uniquement sur du HTML assaini ; `Article.contentHtml` doit être assaini à l'écriture. Ne pas élargir la CSP (`jhipster.security.content-security-policy`) sans accord.
- **Secrets** : jamais dans le code ni dans un `.yml` commité. Le profil `secret-samples` et le `jwtSecretKey` de `.yo-rc.json` sont des valeurs publiques d'exemple : interdits en vraie prod (`src/main/docker/app.yml` active `secret-samples`, usage dev seulement). En prod : variables d'environnement.
- **Données personnelles** (emails, IP, consentements cookies) : ne pas logguer, ne pas exposer dans des endpoints publics, minimiser ce qui est stocké (RGPD).
- **Erreurs** : laisser `ExceptionTranslator` produire des Problem Details ; ne pas renvoyer de stack trace ni de message technique au client.
- **Dépendances** : versions gérées par le BOM JHipster et `package.json` ; signaler une CVE trouvée (`npm audit`, Sonar) et proposer la montée de version plutôt que de la faire en silence.
- Pour une revue complète : skill `security-audit`.
