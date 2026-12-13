# OptiModel (gsplat) catalog mapping

| Catalog id | Character UUID | Pack directory |
|------------|----------------|----------------|
| `samira`   | `a0a234f5-0e04-483c-9cf1-3d5bd88b4442` | `/optimodel/avatars/samira-a0a234f5/`     |
| `sanjay`   | `3c409ac5-2637-4dd6-9c0c-c47c4b085966` | `/optimodel/avatars/sanjay-3c409ac5/`     |

```bash
cp -R ../avatar/public/spatialreal/avatars/samira-a0a234f5 ./optimodel/avatars/
cp -R ../avatar/public/spatialreal/avatars/sanjay-3c409ac5 ./optimodel/avatars/
```

AvatarKit loads metadata via `/optimodel-api/v2/avatar/{characterId}`.