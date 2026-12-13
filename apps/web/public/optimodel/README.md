# OptiModel public URL shim

Pack files are **not** in `/public`. They live in `apps/web/optimodel-assets/`
and are served only through `/optimodel-api/v1/asset/*` with a short-lived
origin-bound session. `/optimodel/:path*` rewrites to that API and returns 401
without a token.

## Seed from upstream avatar repo (example)

```bash
mkdir -p ../optimodel-assets/avatars ../optimodel-assets/sdk
cp -R ../../../../avatar/public/spatialreal/avatars/samira-a0a234f5 ../optimodel-assets/avatars/
cp -R ../../../../avatar/public/spatialreal/avatars/sanjay-3c409ac5 ../optimodel-assets/avatars/
cp ../../../../avatar/public/spatialreal/sdk/unified_model_body.pb.gz ../optimodel-assets/sdk/
```

Optional: pre-encrypt binaries (`optimodel-assets/.enc/`, gitignored):

```bash
pnpm --filter @repo/web encrypt:optimodel
```
