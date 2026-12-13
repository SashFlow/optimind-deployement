# OptiModel local packs (private)

Character Gaussian splat + FLAME assets. Next.js does not serve this folder.

The web app fetch interceptor:

- mints `GET /optimodel-api/v1/session` (origin-bound, ~10 min)
- fetches ciphertext from `/optimodel-api/v1/asset/...`
- decrypts AES-GCM in memory (`OMENC1` envelopes)
- never writes plaintext to Cache API

`index.json` + `model_info.json` stay cleartext. `.ply` / `.pb` / `.gz` /
`.wav` / `idle.frame0.json` are encrypted at rest on first request. AvatarKit
metadata is built from the pack layout, not a `character.json`.
