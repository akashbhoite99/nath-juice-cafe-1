# Nath Juice & Cafe: WordPress site

The website is one WordPress theme. It runs on ordinary Linux hosting (PHP and MySQL). Node is **not** needed on the server.

| Folder | What it is |
|---|---|
| `dist/nath-juice-cafe.zip` | The theme, ready to upload |
| `theme/nath-juice-cafe/` | The theme's files |
| `hero-src/` | Source of the 3D strawberry story and the styles |
| `scripts/` | Build, checks and packaging |

## Put it on your hosting

Needs WordPress 6.5 or newer, PHP 7.4 or newer (8.2+ recommended) and HTTPS.

1. Install WordPress from your hosting panel (Softaculous, "WordPress Installer" or similar).
2. In wp-admin, open **Appearance > Themes > Add New Theme > Upload Theme**, choose `nath-juice-cafe.zip`, then **Install** and **Activate**. The 19 menu items and the Credits page are created automatically, once.
3. Open **Settings > Permalinks**, pick **Post name** and save.
4. In **Settings > General**, set the site title and check that both addresses start with `https://`.

If the upload is refused as too large, unzip the file and copy the `nath-juice-cafe` folder to `wp-content/themes/` with FTP or the file manager. Folders should be 755 and files 644.

Using a cache or "optimise" plugin? If the 3D stops working, exclude `assets/js/hero/` from its "combine / delay JavaScript" option.

## Change the content (all in wp-admin)

| What | Where |
|---|---|
| Items, prices, photos, best sellers | **Menu Items** |
| Phone, WhatsApp, address, hours, map, cafe photo, social links | **Appearance > Customize > Nath Juice & Cafe > Business details** |
| Hero text, section headings, "Why choose us" points | the other sections in the same place |
| Drink of the day in the hero (in turn / always one), days between changes, giant words, colours | **Appearance > Customize > Nath Juice & Cafe > Hero animation**. Preview: add `?flavour=` and `strawberry`, `mango`, `mixed`, `chocolate`, `rose` or `brownie` to the address |
| Customer reviews | **Reviews** (the section appears once one is published) |

Before launch, replace the **placeholder prices** and, when you can, the **stock photos**. A photo's credit disappears from the Credits page once you add your own.

## Change the 3D story or styles

```
npm install
npm run wp            # test WordPress at http://127.0.0.1:9400 (use this address, not localhost)
npm run typecheck
npm run check:motion  # fails if any strawberry would jump
npm run package       # builds, checks for Linux problems, writes the zip
```

- Strawberry movement: `hero-src/src/three/strawberry/berryMotion.ts`
- Scene timing, and how floaty the scrolling feels (`smoothing`): `hero-src/src/config/timeline.ts`
- Testing: add `?debug`, or `?tier=high`, `?tier=lite` or `?tier=static`, to the home page address.
- To update the live site, upload the new zip the same way and choose **Replace active with uploaded**. Content is kept.
