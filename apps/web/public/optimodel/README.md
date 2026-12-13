# OptiModel local packs

Character Gaussian splat + FLAME assets served from this folder (fully offline).

## Seed from upstream avatar repo (example)

```bash
cp -R ../../../avatar/public/spatialreal/avatars/samira-a0a234f5 ./optimodel/avatars/
cp -R ../../../avatar/public/spatialreal/avatars/sanjay-3c409ac5 ./optimodel/avatars/

mkdir -p ./optimodel/sdk
cp ../../../avatar/public/spatialreal/sdk/unified_model_body.pb.gz ./optimodel/sdk/
```

## URLs

| Path | Purpose |
|------|---------|
| `/optimodel/avatars/...` | Character packs |
| `/optimodel/sdk/unified_model_body.pb.gz` | Flame template (replaces `cdn.spatialwalk.*/public/...`) |
| `/optimodel-api/v2/avatar/{id}` | AvatarKit metadata |

The web app fetch interceptor:

- rewrites `cdn.spatialwalk.*/public/*` → `/optimodel/sdk/*`

OptiModel is **fully offline** — it does not use `SPATIALREAL_*` / `SPATIUS_*` env vars.