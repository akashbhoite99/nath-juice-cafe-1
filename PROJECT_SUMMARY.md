# Nath Juice & Cafe — Project Summary

A one-page marketing website for **Nath Juice & Cafe**, a juice centre and cafe at Narpatgiri Chowk, Somwar Peth, Pune.
The homepage opens with a **scroll-controlled 3D story** (strawberries fall into milk and become a strawberry milkshake).
Below it come eight business sections: menu, reviews, location and contact.
There is no online ordering: every "Order" button opens a phone call or WhatsApp.

- **Tagline:** "Made Fresh. Served with Love."
- **Brand colours:** Saffron `#F57C00`, Deep Orange `#D84315`, Sunshine `#FFC107`, Cream `#FFF8E1`, Green `#4CAF50`, Maroon `#6D1B0E`, Charcoal `#333`, Light Grey `#F5F5F5`
- **Fonts:** Poppins (English), Mukta (Marathi). Both are self-hosted through `next/font`.
- **Stack:** Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, three.js with React Three Fiber and drei, GSAP ScrollTrigger.
- **Repository:** private, on GitHub at `akashbhoite99/nath-juice-cafe-1`.

> **Note for developers:** this Next.js version has breaking changes compared with older releases. Read `AGENTS.md`, and the docs in `node_modules/next/dist/docs/`, before changing framework code.

**How to run**

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

**Testing URL flags**

| Flag | What it does |
|---|---|
| `?tier=high`, `?tier=lite`, `?tier=static` | Forces a quality tier |
| `?debug` | Shows a scroll and progress readout |
| `?capture` | Freezes on the finished milkshake (used by `scripts/capture-hero.mjs`) |

---

## 1. Folder structure

```
Juice centre/
├── AGENTS.md              Notes for AI coding agents (Next.js version warning)
├── CREDITS.md             Credits for photos, fonts and software
├── PROJECT_SUMMARY.md     This file
├── README.md
├── package.json / package-lock.json
├── next.config.ts, tsconfig.json, eslint.config.mjs
├── .claude/launch.json    Dev-server config for the Claude desktop preview
├── assets/                Source files (not served to visitors)
│   ├── hero/hero-milkshake-raw.png     Raw capture of the 3D milkshake
│   ├── logo/nath_juice_and_cafe_logo.svg   Master logo (SVG with an embedded PNG)
│   └── models/raw/        Downloaded 3D models go here (git-ignored, currently empty)
├── docs/
│   ├── BRIEF.md           Original project brief
│   └── MODELS.md          How to download and prepare strawberry models
├── scripts/               Node scripts that are run by hand
│   ├── capture-hero.mjs   Photographs the 3D milkshake → public/images/hero-milkshake.webp
│   ├── make-logo.mjs      Master logo → public/logo.webp and public/logo-512.webp
│   ├── models.config.mjs  List of models for prepare-models.mjs
│   └── prepare-models.mjs Shrinks and compresses downloaded .glb/.gltf models
├── public/                Served as-is
│   ├── logo.webp, logo-512.webp
│   └── images/
│       ├── cafe.webp              Shop-front photo (Visit section)
│       ├── hero-milkshake.webp    Still hero image (no-3D version)
│       └── menu/*.webp            19 menu images
└── src/
    ├── app/               Routes: layout.tsx, page.tsx (home), credits/page.tsx, globals.css, icons
    ├── components/
    │   ├── hero/          The 3D hero's HTML layer (wrapper, text panels, loading screen…)
    │   ├── layout/        Header, Footer, Logo, floating WhatsApp button
    │   ├── sections/      The 8 homepage sections
    │   └── ui/            Reusable pieces (Button, Section, ProductCard…)
    ├── config/            Business details, timeline, quality tiers, 3D look, model list
    ├── content/           Editable text (hero, headings, UI labels) and the i18n helper
    ├── data/              Menu, reviews, features, credits
    ├── hooks/             useQualityTier
    ├── lib/               Small helpers (shared hero state, loading store, idle, formatting)
    └── three/             All 3D code (canvas, camera, lights, scene objects)
        ├── milkshake/     Glass, liquid, cream, straw, glass profile
        ├── objects/       Strawberries, droplets, milk pool, splash, milkshake assembly
        └── strawberry/    Code-built strawberry, plus the model-loading adapter
```

The places to edit content are:
- `src/config/site.ts`: phone, address, hours, map links, socials
- `src/data/menu.ts`: menu items, prices and photos
- `src/data/reviews.ts`: reviews
- `src/content/*`: all other text
- `src/config/timeline.ts`: hero timing

---

## 2. Dependencies (from `package.json`)

**Runtime (`dependencies`)**

| Package | Version | Used for |
|---|---|---|
| next | 16.5.1 | Framework (App Router) |
| react | 19.3.1 | UI library |
| react-dom | 19.3.1 | UI library |
| three | ^0.187.0 | 3D engine |
| @react-three/fiber | ^9.8.2 | Writing three.js scenes as React components |
| @react-three/drei | ^10.7.9 | Helpers: Lightformer environment, PerformanceMonitor, GLTF loading |
| gsap | ^3.15.1 | ScrollTrigger: turns scrolling into hero progress, fades the text |
| @gsap/react | ^2.1.2 | `useGSAP` hook (setup and clean-up inside React) |
| meshoptimizer | ^1.3.0 | Decoding compressed (meshopt) .glb models |

**Development (`devDependencies`)**

| Package | Version | Used for |
|---|---|---|
| tailwindcss | 4.3.3 | Styling |
| @tailwindcss/turbopack | 4.3.3 | Tailwind support in Turbopack |
| typescript | ^5 | Type checking |
| @types/node | ^20 | Type definitions |
| @types/react | ^19 | Type definitions |
| @types/react-dom | ^19 | Type definitions |
| @types/three | ^0.187.0 | Type definitions |
| eslint | ^10 | Linting |
| eslint-config-next | 16.5.1 | Next.js lint rules |
| @gltf-transform/core | ^4.5.1 | Used by `scripts/prepare-models.mjs` to optimise models |
| @gltf-transform/extensions | ^4.5.1 | Same |
| @gltf-transform/functions | ^4.5.1 | Same |

**Tools used outside `package.json`**
- `sharp` comes with Next.js. The image scripts use it.
- The menu-photo cut-outs were made with `rembg` (MIT licence) in a separate Python environment, outside the project. The website does not need it.

All dependencies are free and open-source. There are no paid APIs and no API keys.

---

## 3. Components and modules (one line each)

### App routes (`src/app`)
| File | Purpose |
|---|---|
| `layout.tsx` | Root HTML shell: loads Poppins and Mukta, sets site metadata, wraps every page |
| `page.tsx` | Homepage: sets the section order (hero, then the 8 sections) |
| `credits/page.tsx` | `/credits`: credits for photographers and 3D artists (not indexed by search engines) |
| `globals.css` | Tailwind v4 theme (brand colours, fonts) plus the `calm:` and `short:` custom variants, focus styles and capture-mode styles |

### Hero (`src/components/hero`)
| File | Purpose |
|---|---|
| `HeroExperience.tsx` | Hero wrapper: picks the quality tier, owns the GSAP ScrollTrigger timeline, loads the 3D canvas lazily, switches to the still version on failure |
| `StoryPanels.tsx` | HTML text panels, one per scene. Also contains the still layout (headline, call-to-action, milkshake photo) for the no-3D version |
| `LoadingScreen.tsx` | Branded overlay (logo and progress bar) shown while the 3D downloads |
| `ThreeErrorBoundary.tsx` | Catches crashes in the 3D scene and shows the still hero instead |
| `DebugHud.tsx` | Readout of scroll, progress and scene, shown with `?debug` |

### Layout (`src/components/layout`)
| File | Purpose |
|---|---|
| `Header.tsx` | Fixed header. Transparent over the hero and frosted once you scroll. Always shows Call and WhatsApp; on mobile the links fold into a menu |
| `Footer.tsx` | Logo, tagline, quick links, contact, hours, socials and the link to the credits page |
| `Logo.tsx` | Round Marathi badge, with an optional English name beside it |
| `FloatingWhatsApp.tsx` | Floating WhatsApp button on phones and tablets |

### Homepage sections (`src/components/sections`, in page order)
| File | Purpose |
|---|---|
| `BestSellers.tsx` | 1. Our Best Sellers: every item with `bestSeller: true` |
| `FreshJuices.tsx` | 2. Fresh Juices: category `juice` |
| `Milkshakes.tsx` | 3. Milkshakes & Smoothies: categories `shake` and `smoothie` |
| `CafeMenu.tsx` | 4. Special Cafe Menu: category `cafe`, shown on a dark maroon "menu board" |
| `WhyChooseUs.tsx` | 5. Why Choose Us: points from `src/data/features.ts` |
| `Reviews.tsx` | 6. Customer Reviews, with initials avatars and a "Sample" badge on placeholder reviews |
| `VisitCafe.tsx` | 7. Visit Our Cafe: shop photo, address, hours, Get Directions |
| `Contact.tsx` | 8. Contact & Location: Call and WhatsApp cards plus an embedded Google Map |

### UI building blocks (`src/components/ui`)
| File | Purpose |
|---|---|
| `Section.tsx` | Shared section shell: spacing, eyebrow, title, intro and colour tone |
| `Container.tsx` | Centred, maximum-width wrapper with side padding |
| `Button.tsx` | Styled link button (primary, secondary and outline variants) |
| `ProductGrid.tsx` | Swipeable row on phones; a grid of 2, 3 or 4 columns on larger screens |
| `ProductCard.tsx` | Menu card: image, name, description, price, and an "Order" button that opens WhatsApp |
| `ProductImage.tsx` | The item's photo, or a coloured placeholder if it has none |
| `Stars.tsx` | Five-star rating that screen readers can read |
| `Icons.tsx` | Inline SVG icons (phone, WhatsApp, pin, clock and others) |

### 3D (`src/three`)
| File | Purpose |
|---|---|
| `Experience.tsx` | The one fixed WebGL canvas: renderer settings, staged start-up, performance monitor, context-loss handling |
| `CameraRig.tsx` | Runs first every frame: eases progress toward the scroll position and moves the camera through all 5 scenes |
| `Lighting.tsx` | Warm key and rim lights, plus a studio environment built from Lightformers (no HDRI download) |
| `Prewarm.tsx` | Prepares all shaders ahead of time (`compileAsync`) in an idle moment, so nothing stutters when it first appears |
| `story.ts` | Choreography shared by scenes 2–5: fall windows, landing points, splash timing, fill level, cream, straw and garnish timing |
| `objects/Strawberries.tsx` | Instanced strawberries: float, fall, splash into the milk, then one returns as the garnish |
| `objects/FallDroplets.tsx` | Water droplets streaking past during the fall |
| `objects/MilkPool.tsx` | Milk surface shaped on the GPU: waves, ripples where berries land, a pink swirl as it mixes |
| `objects/MilkSplash.tsx` | Splash where the main berry lands: crown, central jet and ballistic droplets |
| `objects/Milkshake.tsx` | Assembles scenes 4 and 5: glass, liquid, cream, straw and a soft shadow |
| `milkshake/glassShape.ts` | The glass profile used by the glass, the liquid, the cream and the condensation |
| `milkshake/Glass.tsx` | Clear glass in two passes (back faces, then front), with edge highlights and condensation beads |
| `milkshake/ShakeLiquid.tsx` | Wobbling pour stream, liquid body clipped to the fill level, rippling top surface, impact droplets |
| `milkshake/WhippedCream.tsx` | Star-nozzle tube along a narrowing spiral, revealed bit by bit so it looks piped on |
| `milkshake/Straw.tsx` | Paper straw with saffron stripes that slides in |
| `strawberry/strawberryGeometry.ts` | Code-built strawberry (body with painted seeds, plus leaves). Used while no model file is set |
| `strawberry/berryParts.ts` | Normalises downloaded models or the code-built berry into the same parts (fixes quantized .glb files) |

### Configuration, content, data, hooks and helpers
| File | Purpose |
|---|---|
| `config/site.ts` | Business details: phone, WhatsApp, address, hours, maps, socials, cafe photo |
| `config/timeline.ts` | Master timeline: scene ranges, hero scroll length, text fade, smoothing |
| `config/quality.ts` | Settings for the high and lite tiers (berry counts, droplets, resolution, materials…) |
| `config/scene.ts` | 3D look: milk and pink colours, pool size, glass size and colours, `MILK_Y`, `GLASS_Y` |
| `config/models.ts` | List of strawberry `.glb` files (empty, so the code-built berry is used) |
| `content/hero.ts` | Hero text per scene, image alt text and the loading message |
| `content/sections.ts` | Section eyebrows, titles and intro lines |
| `content/ui.ts` | Nav links, button labels, other UI text |
| `content/i18n.ts` | `{ en, mr? }` text type and a `t()` helper. Marathi falls back to English |
| `data/menu.ts` | All 19 menu items: name, description, price, category, best-seller flag, image |
| `data/reviews.ts` | Six sample reviews |
| `data/features.ts` | "Why choose us" points |
| `data/credits.ts` | Credits for 3D models (none yet) and menu photos (14 Unsplash entries) |
| `hooks/useQualityTier.ts` | Picks high, lite or static once on the device (or from `?tier=`) |
| `lib/progress.ts` | `heroState {target, current, pointer}`: a plain mutable object read every frame |
| `lib/loading.ts` | Tiny progress store (0 → 1) for the loading screen, read with `useSyncExternalStore` |
| `lib/idle.ts` | `whenIdle()`: runs work in `requestIdleCallback`, with a timeout fallback |
| `lib/random.ts` | Seeded random numbers, so the berry layout is the same on every visit |
| `lib/format.ts` | `formatPrice()` for ₹ amounts |

---

## 4. Scroll timeline and the 5 hero scenes

### How scrolling drives the story
1. **One number drives everything:** scroll progress from 0 to 1.
   - `HeroExperience` renders a tall scroll "track": 5 screen heights on desktop, 4 on mobile (`scrollLength` in `timeline.ts`).
   - Inside the track, a sticky full-screen layer holds the text panels.
   - The WebGL canvas sits in a `position: fixed` layer behind it.
2. **GSAP turns scrolling into progress.**
   - A GSAP timeline exactly 1 unit long is attached to the track with ScrollTrigger (`start: "top top"`, `end: "bottom bottom"`, `scrub: 0.5`).
   - Its `onUpdate` writes `self.progress` into `heroState.target`.
   - The same timeline fades each scene's text panel in and out. The fade length is `textFade` (18 %) of the scene's range.
3. **The 3D follows smoothly.**
   - Each frame, `CameraRig` eases `heroState.current` toward `heroState.target` (`smoothing = 4`).
   - Every 3D object reads `heroState.current`.
   - All motion is computed from progress, not from elapsed time. So scrolling back plays the story backwards, and stopping freezes it.
4. **Rendering pauses off-screen.** A second ScrollTrigger sets `active` to false once the hero leaves the screen. The canvas then switches to `frameloop="never"` and the backdrop is hidden.
5. **To change timing,** edit the ranges in `src/config/timeline.ts`. The 3D, the text and the helpers (`local()`, `sceneAt()`) all follow.

### Scenes and their scroll ranges

| # | Scene id | Progress range | What happens | Main code |
|---|---|---|---|---|
| 1 | `intro` | **0.00 – 0.20** | Strawberries float and turn slowly. The camera pushes in slowly; on desktop it also follows the mouse. Headline "Freshness in Every Sip." | `Strawberries.tsx`, `CameraRig.tsx` |
| 2 | `fall` | **0.20 – 0.40** | Berries fall one after another, each in its own fall window (`createFallPlan` in `story.ts`), with small extra pieces and water droplets. The camera follows the group down (`groupFallY`) and tilts toward the milk. | `story.ts`, `Strawberries.tsx`, `FallDroplets.tsx` |
| 3 | `splash` | **0.40 – 0.60** | The main berry hits the milk at `HERO_IMPACT = 0.43`: crown splash, jet and droplets. Every berry that lands makes ripples. Pink swirls through the milk as it mixes (`mixAmount`, `swirlAmount`, 0.47–0.60). The camera circles round. | `MilkSplash.tsx`, `MilkPool.tsx` |
| 4 | `fill` | **0.60 – 0.82** | The glass comes in (`glassIn`, 0.60–0.665). The strawberry milk pours (`POUR`: start 0.625, hits 0.64, stops 0.785, ends 0.805). The level rises (`fillLevel`) and condensation forms. The milk pool hides after 0.68. | `Milkshake.tsx`, `ShakeLiquid.tsx`, `Glass.tsx` |
| 5 | `reveal` | **0.82 – 1.00** | Whipped cream is piped on (`creamAmount`, 0.825–0.90). The striped straw slides in (`strawAmount`, 0.87–0.925). A strawberry drops on as the garnish and bounces (`garnishAmount`, from 0.90). The camera pulls back to frame the drink beside the call-to-action. | `WhippedCream.tsx`, `Straw.tsx`, `Strawberries.tsx`, `CameraRig.tsx` |

**Camera details** (in `CameraRig.tsx`)
- Fill scene: distance 12.5 on portrait screens and 9.5 on landscape, with the glass shifted left on landscape.
- Reveal: distance 17 on portrait screens and 13 otherwise.
- Wide but short screens (phones held sideways) get their own framing, so the milkshake isn't hidden behind the text.

---

## 5. 3D models and assets

### 3D models
- **No downloaded 3D model is used yet.**
  - `src/config/models.ts` has an empty `strawberryModels` list, and there is no `public/models/` folder.
  - Strawberries are **built in code** (`strawberryGeometry.ts`): a lathe-shaped body with a painted canvas texture for skin and seeds, plus leaves.
- **Everything else is also built in code, so it adds no file size:** glass, milk, splash, cream, straw and droplets.
- The model pipeline is ready:
  - `docs/MODELS.md` explains where to download strawberries (Sketchfab, CC-BY).
  - `scripts/prepare-models.mjs` (gltf-transform plus meshopt) shrinks them into `public/models/`.
  - The brief's budget for models is about **5 MB**.

### Image assets (served from `public/`)

| File | Size | Notes |
|---|---|---|
| `public/images/cafe.webp` | 91 KB | Shop front, from the cafe's own Google listing |
| `public/images/hero-milkshake.webp` | 74 KB | Still hero (no-3D version), captured from the 3D scene by `capture-hero.mjs` |
| `public/logo-512.webp` | 68 KB | Logo for the loading screen |
| `public/logo.webp` | 26 KB | Logo for the header and footer |
| `public/images/menu/*.webp` | 19 files, 12–66 KB each, **≈ 610 KB total** | 1200×900. Each dish is cut out onto the same cream background |

**Menu image sizes**

| Item | Size | Item | Size |
|---|---|---|---|
| strawberry-milkshake | 12 KB | pomegranate-juice | 28 KB |
| mango-milkshake | 16 KB | pineapple-juice | 39 KB |
| chocolate-shake | 18 KB | watermelon-juice | 43 KB |
| cold-coffee | 20 KB | veg-grilled-sandwich | 43 KB |
| berry-blast-smoothie | 22 KB | cheese-corn-sandwich | 45 KB |
| mixed-fruit-juice | 23 KB | masala-chai | 46 KB |
| banana-oats-smoothie | 23 KB | masala-maggi | 47 KB |
| mosambi-juice | 27 KB | french-fries | 66 KB |
| chikoo-shake | 27 KB | | |
| orange-juice | 30 KB | | |
| kesar-badam-shake | 31 KB | | |

**Where the menu photos come from**
- **Own photos** (from the cafe's Google listing): strawberry milkshake, mango milkshake, cold coffee, and both sandwiches.
- **Unsplash photos** for the other 14 items, under the Unsplash License (free for commercial use). They are credited on `/credits` and in `CREDITS.md`.
- Images are served through `next/image`, which resizes them and loads them lazily.

### Source assets (not served)

| File | Size |
|---|---|
| `assets/logo/nath_juice_and_cafe_logo.svg` | 2.0 MB (master logo) |
| `assets/hero/hero-milkshake-raw.png` | 335 KB (raw capture) |

### Fonts
Poppins and Mukta from Google Fonts, downloaded at build time and self-hosted by `next/font` (only the weights the site uses).

---

## 6. Status: finished, placeholder, broken or unfinished

### Finished
- **Phases 0–5 (approved):**
  - project setup and brand theme
  - all 8 business sections
  - the full 5-scene 3D hero
  - Call and WhatsApp ordering everywhere, plus the floating WhatsApp button on mobile
- **Phase 6 work (delivered, approval pending):**
  - quality tiers
  - reduced-motion and static fallback
  - loading screen
  - WebGL fallback (error boundary, context loss, slow device)
  - staged start-up and shader prewarm
  - contrast fixes
- **Language structure:** prepared (`{ en, mr }` text and Mukta loaded).
- **Credits:** `/credits` page plus `CREDITS.md`.
- **Real details already in:** phone and WhatsApp (+91 79726 36548), address, Google Maps links and embed, shop-front photo.

### Placeholder (needs real content before launch)
- **Menu prices and some items** in `src/data/menu.ts` are placeholders and are marked so in the file. The cafe's real printed menu (milk shakes ₹50–60, mastani, sandwiches, pav bhaji…) is different; the owner chose to keep the current items for now.
- **Juice prices:** the owner will send the real list.
- **Reviews** (`src/data/reviews.ts`): six **made-up sample reviews** with made-up names. Each shows a "Sample" badge. Replace them with real Google reviews.
- **14 of 19 menu photos** are Unsplash stock photos. Chikoo Shake shows a chikoo fruit, not the shake; Mosambi Juice shows lime soda.
- **Opening hours** say "9:00 AM – 8:00 PM", but the Google listing says the cafe closes at 11 PM. This needs confirming.
- **Empty in `site.ts`:** `googleReviewsUrl`, `socials.instagram`, `socials.facebook` and `contact.email`. Their buttons are hidden while empty.
- **The still hero image** (`hero-milkshake.webp`) was captured from the code-built strawberries. Re-run `node scripts/capture-hero.mjs` after adding real models.

### Unfinished or broken
- **Real strawberry models not added** (see section 5). The code-built berry works, but looks less realistic.
- **Marathi toggle (English / मराठी) not built.** The structure is ready, but by agreement it waits for approval.
- **Phase 7 not started:** SEO, LocalBusiness structured data, sharing image (Open Graph), Maps and WhatsApp polish, deployment. Production source maps and the "legacy JavaScript" warning were also deferred to Phase 7.
- **Lighthouse re-audit not run** after the Phase 6 performance fixes. The numbers below are from before the fixes.
- **Small image flaws:**
  - The veg grilled sandwich cut-out has a straight cut on its right edge, because the source photo was cropped there.
  - Stock-photo glasses differ in shape from each other.
- **No known functional bugs:** lint, type check and production build all pass.

---

## 7. Mobile fallback and reduced-motion handling

**Three quality tiers**, decided once on the device by `useQualityTier()`:

| Tier | When | What visitors get |
|---|---|---|
| `high` | Desktop / laptop with ≥ 3 CPU cores and > 2 GB memory | Full 3D: 18 berries, mouse parallax, glossy physical materials, sharpness up to 2× (DPR) |
| `lite` | Phones, tablets and touch devices (any screen ≤ 767 px or coarse pointer), or ≤ 2 cores / ≤ 2 GB memory | Same story, lighter: 10 berries, fewer droplets, lower resolution, no antialiasing, cheaper materials, sharpness up to 1.5×, no parallax, shorter scroll (4 screens instead of 5) |
| `static` | "Reduce motion" is on, there is no WebGL, or the 3D failed | **No 3D at all**: one calm screen with headline, tagline, call-to-action and the still milkshake photo (`hero-milkshake.webp`) |

**Reduced motion**
- `prefers-reduced-motion: reduce` gives the `static` tier, so no 3D code or animation runs.
- The CSS variant `calm:` (in `globals.css`) applies when either the reduced-motion media query matches or the hero has `data-tier="static"`. It switches the hero to the still layout:
  - one screen tall (`h-svh`) instead of the long scroll track
  - a two-column layout on large screens
  - the image first on phones
  - the scroll hint and "skip" link hidden
- A pure-CSS `motion-reduce:` rule also shortens the track, so the right layout shows even before JavaScript runs.

**Run-time fallbacks** (the page switches to `static` while it is running)
- **Crash in the 3D code:** `ThreeErrorBoundary` catches it.
- **Graphics context lost:** listened for with `webglcontextlost` in `Experience.tsx`.
- **Device too slow:**
  - drei's `PerformanceMonitor` counts frame-rate drops, but only while the tab is visible.
  - The 1st drop lowers the resolution (DPR = 1).
  - The 3rd drop switches to the still version, but only if the visitor is still near the top of the page, so the page never jumps mid-story.

**Other mobile handling**
- `ScrollTrigger.config({ ignoreMobileResize: true })` stops address-bar resizing from causing jumps.
- `svh` units are used for screen heights.
- The `short:` variant (`max-height: 540px` and wide aspect) gives phones held sideways their own text layout, and the camera frames for them too.
- The layout was checked at 320 px wide: no horizontal overflow.
- Menus are swipeable rows on phones, and the WhatsApp button floats on mobile.

**Loading screen**
- Appears only if loading takes longer than 250 ms, and only when the visitor is near the top of the page.
- Shows real progress: 15 % when the code is requested, 50 % when the scene starts, then model loading, then 100 % at the first frame.
- Gives up after 7 seconds.

---

## 8. Known performance issues

Measured with Lighthouse, mobile profile, on a local production build, **before** the Phase 6 fixes (a re-audit has not been run yet):

| Metric | Result |
|---|---|
| Performance score | **72** |
| Accessibility | 96 |
| Best practices | 100 |
| SEO | 100 |
| First Contentful Paint | 1.1 s |
| Largest Contentful Paint | 2.0 s |
| Total Blocking Time | **1,890 ms** (the main problem) |
| Cumulative Layout Shift | 0 |

**Known issues**

1. **Large 3D JavaScript bundle.**
   - The three.js, React Three Fiber and drei chunk is about **1.1 MB raw / ≈ 300 KB gzipped**. All JavaScript together is ≈ 536 KB gzipped.
   - Profiling showed the chunk taking ~77 ms to run, a ~108 ms React commit and a ~135 ms first frame. This is the main cause of the blocking time.
   - *Mitigations already in place:*
     - the 3D is loaded lazily, after the page text
     - scenes 2–5 are mounted later, in an idle moment
     - shaders are compiled ahead of time (`compileAsync`)
2. **Unused JavaScript (~219 KB)** and **legacy JavaScript (~14 KB)** reported by Lighthouse. Planned for Phase 7: a modern browser target and fewer drei helpers.
3. **CSS blocks rendering.** It's a single small stylesheet, but Lighthouse flags it.
4. **No production source maps.** Planned for Phase 7.
5. **Fixed after the audit, not yet re-measured:**
   - colour contrast (tagline darkened to `#BF360C`)
   - over-sized logo images (correct `sizes` set)
6. **Cost on weak phones.** The milk pool shader grid (96–180 segments), the splash droplets and the glass pass on top all cost GPU time. The `lite` tier reduces them; the 3rd frame-rate drop switches to the still version.
7. **Stale images during development only.** Browsers and the dev server cache resized images, so after replacing a menu photo you may need Ctrl+Shift+R (or a dev-server restart) to see it. This doesn't affect fresh visitors.
