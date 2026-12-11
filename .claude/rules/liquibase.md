---
paths:
  - "src/main/resources/config/liquibase/**"
---
# Liquibase

- Changelogs générés (`changelog/<horodatage>_added_entity_*.xml`) : ne jamais les modifier. Changements manuels dans `changelog/custom/`.
- `master.xml` inclut chaque changelog au-dessus des needles `jhipster-needle-liquibase-add-*`. Un changelog absent de `master.xml` n'est jamais exécuté.
- Ne jamais éditer un changeset déjà appliqué (checksum) : en ajouter un nouveau.
- Types portables H2/PostgreSQL : `${datetimeType}`, `${clobType}`, `${blobType}`, `${uuidType}`, `${floatType}`, `${timeType}`, `${now}` (définis dans `master.xml`).
- CSV dans `data/`, séparateur `;`. Contexts : `dev, faker` en dev, `test` en test.
