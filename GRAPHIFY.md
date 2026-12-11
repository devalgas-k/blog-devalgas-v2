# Graphify dans blog-devalgas-v2

Graphify transforme le code du projet en un graphe de connaissances (`graphify-out/graph.json`).
Claude Code interroge ce graphe au lieu de lire et de chercher dans des dizaines de fichiers.
Sur ce projet, une question coûte environ **1 300 tokens au lieu de ~173 000** si on lisait tout le code (mesure `graphify benchmark` : environ 130 fois moins).

Construire le graphe du code ne coûte rien : l'analyse est locale (tree-sitter), sans LLM ni clé API.
Seule l'analyse de la documentation (`/graphify .`) utilise un LLM.

## Ce qui est installé

| Élément                             | Où                                                                  | Rôle                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| CLI `graphify` (paquet `graphifyy`) | `~/.local/bin/graphify` (via uv)                                    | Construire et interroger le graphe                                                      |
| Skill Claude Code                   | `.claude/skills/graphify/`                                          | Commande `/graphify` dans Claude Code                                                   |
| Section graphify                    | `CLAUDE.md`                                                         | Demande à Claude d'utiliser le graphe avant de chercher                                 |
| Hooks Claude Code                   | `.claude/settings.json`                                             | Rappellent à Claude d'utiliser le graphe avant un Read/Grep (max 5 rappels par session) |
| Hooks git                           | `.husky/post-commit`, `post-checkout`, `post-merge`, `post-rewrite` | Reconstruisent le graphe automatiquement, en arrière-plan                               |
| Exclusions                          | `.graphifyignore`                                                   | Retire du graphe ce qui n'apporte rien (dépendances npm, dashboards Grafana, wrappers)  |
| Graphe                              | `graphify-out/` (ignoré par git)                                    | `graph.json`, `GRAPH_REPORT.md`, `graph.html`                                           |

## L'automatisation (zéro effort, zéro coût)

Le graphe se met à jour tout seul, sans LLM :

- **après chaque commit** : seuls les fichiers modifiés sont réanalysés ;
- **après un changement de branche, un merge, un `git pull` ou un rebase** : reconstruction complète.

La reconstruction tourne en arrière-plan : `git commit` n'attend pas. Journal : `~/.cache/graphify-rebuild.log`.

Pour sauter le hook une fois : `GRAPHIFY_SKIP_HOOK=1 git commit ...`
Pour vérifier les hooks : `graphify hook status`

Si tu as modifié du code sans commiter et que tu veux un graphe à jour tout de suite :

```bash
graphify update .
```

## Utiliser le graphe

### Dans Claude Code

Rien à faire : grâce à `CLAUDE.md` et aux hooks, Claude consulte le graphe de lui-même.
Tu peux aussi demander explicitement :

```
/graphify query "comment fonctionne l'authentification JWT ?"
/graphify path "AccountResource" "UserRepository"
/graphify explain "UserService"
```

### Dans le terminal

Du moins cher au plus cher en tokens :

| Besoin                             | Commande                                                                    |
| ---------------------------------- | --------------------------------------------------------------------------- |
| Où est défini un symbole           | `graphify def UserService`                                                  |
| Qui appelle une méthode            | `graphify callers UserService.registerUser`                                 |
| Ce qu'une méthode appelle          | `graphify callees UserService.registerUser`                                 |
| Chemin d'appel entre deux symboles | `graphify chain UserResource.createUser UserService.createUser`             |
| Qui importe un fichier             | `graphify importers src/main/webapp/app/shared/config/axios-interceptor.ts` |
| Tests qui couvrent un symbole      | `graphify tests UserService.registerUser`                                   |
| Symboles d'un fichier              | `graphify outline src/main/java/com/devalgas/service/UserService.java`      |
| Expliquer un concept               | `graphify explain "UserService"`                                            |
| Question large                     | `graphify query "how does authentication work?"`                            |
| Impact d'un changement             | `graphify affected "<id du nœud>"` (id donné par `explain`)                 |

Un nom présent côté Java et côté Vue (ex. `UserService`) est signalé comme ambigu : précise avec `Classe.méthode` (ex. `UserService.registerUser`) ou avec l'id du nœud que Graphify affiche.

## Les règles pour réduire les coûts

1. **Préférer les commandes courtes** (`def`, `callers`, `outline`…) : quelques dizaines de tokens. `query` renvoie un sous-graphe (~2 000 tokens max) : à garder pour les questions larges.
2. **Ne lire `GRAPH_REPORT.md` que pour une vue d'ensemble** de l'architecture, pas à chaque question.
3. **Laisser les hooks git faire les mises à jour** : `graphify update .` est gratuit, ne jamais relancer `/graphify .` juste pour rafraîchir le code.
4. **N'utiliser `/graphify .` (avec LLM) que quand la documentation change** (README, docs), et en mode incrémental : `/graphify . --update`.
5. **Garder le graphe propre** : ajoute dans `.graphifyignore` les dossiers générés ou inutiles (un chemin par ligne, même syntaxe que `.gitignore`). Graphify respecte déjà `.gitignore` (donc `target/`, `node_modules/`).
6. **Mesurer** : `graphify benchmark` montre le gain en tokens par question.

## Maintenance

| Action                                      | Commande                                                                    |
| ------------------------------------------- | --------------------------------------------------------------------------- |
| Mettre à jour Graphify                      | `uv tool upgrade graphifyy`                                                 |
| Après une mise à jour majeure               | `graphify install --project --platform claude` puis `graphify hook install` |
| Reconstruire après un gros refactoring      | `graphify update . --force`                                                 |
| Bloquer la mise à jour auto du skill global | `export GRAPHIFY_NO_AUTO_REFRESH=1`                                         |
| Retirer les hooks git                       | `graphify hook uninstall`                                                   |
| Retirer l'intégration Claude Code           | `graphify claude uninstall`                                                 |
| Tout retirer, graphe compris                | `graphify uninstall --purge`                                                |

Documentation officielle : https://docs.graphify.com · Code source : https://github.com/Graphify-Labs/graphify
