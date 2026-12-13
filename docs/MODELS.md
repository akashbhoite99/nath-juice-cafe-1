# Adding photorealistic 3D models

The site works without these files (it shows code-built strawberries), but
the real models make it look like a commercial food advert.

All models below are **free** under **CC Attribution 4.0** (CC-BY): free for
commercial use, as long as the creator is credited. The credit is shown
automatically in the site footer from `src/data/credits.ts`.

## 1. Download (needs a free Sketchfab account)

On each page: **Download 3D Model** → choose **glTF** (the `.zip`) or **GLB**.

| Save as (in `assets/models/raw/`) | Model | Page |
|---|---|---|
| `single-strawberry.zip` | "Single Strawberry" by Andrei_Alexandrescu | https://sketchfab.com/3d-models/single-strawberry-8762d4cd820745afba7eb22b0acb2cfd |
| `strawberry-gelmi.zip` | "Strawberry" by rodrigogelmi | https://sketchfab.com/3d-models/strawberry-dd6a424807614544835c8cc4529d6f0d |
| `liquid-splash-2.zip` | "Liquid Splash 2" by mamasneakers (Phase 4) | https://sketchfab.com/3d-models/liquid-splash-2-6624b028fa1e4ace900feab112532f11 |
| `liquid-splash-3.zip` | "Liquid Splash 3" by mamasneakers (Phase 4) | https://sketchfab.com/3d-models/liquid-splash-3-df6c348334ca4e65966c2a9b19a48c21 |

Rename the downloaded file to the name in the first column (or unzip it into a
folder with that name — both work). If a link redirects, search Sketchfab for
the model title and author.

> Check the licence on each page says **CC Attribution** before downloading.
> Don't use models marked *NonCommercial* (NC) — this is a business site.

## 2. Optimise

```powershell
node scripts/prepare-models.mjs
```

This shrinks each model (fewer triangles, 1024 px WebP textures, Meshopt
compression) and writes it to `public/models/`. It prints a before/after report
and warns if all models together go over the 5 MB budget.
Settings per model live in `scripts/models.config.mjs`.

## 3. Use

Un-comment the model lines in `src/config/models.ts`. If a berry appears
upside-down or sideways, change its `rotation` (degrees) — e.g. `[-90, 0, 0]`.

## 4. Credit

Add each model you use to `src/data/credits.ts` (title, author, link, licence).
Also listed in `CREDITS.md`.

## Other free sources

- **KIRI Engine fruit & veg pack** — 141 CC0 photo-scans with full PBR maps
  (FBX/Blender; free account). FBX can be converted to GLB in Blender
  (File → Export → glTF 2.0), then run step 2.
- **Poly Haven** (polyhaven.com) — CC0 models and HDRIs, no account needed.
