---
paths:
  - ".github/**"
  - "src/main/docker/**"
  - ".husky/**"
  - ".devcontainer/**"
---
# CI/CD et Docker

- Dépôt GitHub (`origin` = github.com). Aucun pipeline n'existe encore : le créer avec le générateur (skill `cicd-github-actions`), pas à la main.
- `.github/workflows/main.yml` produit par `npx jhipster ci-cd` est un fichier généré : ne pas le modifier. Étapes en plus → workflow séparé `.github/workflows/custom-<nom>.yml`.
- Les pipelines appellent les scripts npm existants (`ci:backend:test`, `ci:frontend:test`, `ci:e2e:*`, `java:docker`) plutôt que de dupliquer des commandes Maven.
- Secrets uniquement dans GitHub Secrets (`${{ secrets.X }}`), jamais dans un fichier commité. Ne pas réutiliser les valeurs de `secret-samples` ni le `jwtSecretKey` de `.yo-rc.json` en prod.
- Image Docker : Jib (`./npmw run java:docker`, `-Pprod`), pas de Dockerfile applicatif. Compose dans `src/main/docker/` (fichiers générés, usage dev) ; variantes perso → `src/main/docker/custom-*.yml`.
- Hooks Git (Husky) : `pre-commit` lance lint-staged (Prettier) ; hooks `post-*` de Graphify. Ne pas les désactiver ni committer avec `--no-verify`.
- Déploiement en prod, push d'image ou de tag : action irréversible, toujours demander à l'utilisateur.
