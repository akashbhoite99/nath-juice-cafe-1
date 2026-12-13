# Nath Juice & Cafe — project brief (summary)

> Short summary of the owner's brief so future work keeps the same rules.
> Paste the full original brief below if you want it kept word for word.

## Working rules
- Work one phase at a time; after each phase, stop, explain how to test, wait for approval.
- Free / open-source tools only. Ask before adding anything paid or licence-restricted.
- Keep colours, text and prices in config/data files (never hard-coded in components).
- English first; Marathi (Mukta font) prepared but the full toggle is built only after approval.

## Phases
0. Plan (done) · 1. Foundation · 2. Non-3D sections · 3. 3D engine + Scene 1 ·
4. Scenes 2–3 · 5. Scenes 4–5 · 6. Mobile, a11y, performance · 7. Polish, SEO, deploy

## Hero story (scroll progress 0 → 1, ranges in `src/config/timeline.ts`)
1. Floating strawberries 0.00–0.20 — "Freshness in Every Sip." / "Made Fresh. Served with Love."
2. Strawberries falling 0.20–0.40
3. Milk splash + mixing, cream → pink 0.40–0.60
4. Glass filling 0.60–0.82
5. Final reveal, orbiting camera 0.82–1.00 — "Your Happiness, Served Fresh." + "Explore Our Menu"

## Brand
Saffron #F57C00 (dominant), Deep Orange #D84315, Sunshine #FFC107, Cream #FFF8E1,
Fresh Green #4CAF50, Maroon #6D1B0E, Charcoal #333333, Light Grey #F5F5F5, White.
Gradient: linear-gradient(110deg, #F57C00 0%, #FFC107 60%, #FFF8E1 100%).
Fonts: Poppins (English), Mukta (Marathi). Voice: warm, fresh, friendly.

## Sections after the hero
Best Sellers · Fresh Juices · Milkshakes & Smoothies · Special Cafe Menu ·
Why Choose Us · Reviews · Visit Our Cafe · Contact & Location.
Ordering: Call + WhatsApp only, floating WhatsApp button on mobile.

## Decisions so far
- Logo: master file in assets/logo/ (a PNG inside an SVG, not true vector).
  `node scripts/make-logo.mjs` makes public/logo.webp, logo-512.webp and the app icons.
- Text contrast: body text Charcoal, headings Maroon/Deep Orange, buttons use
  charcoal text on saffron or large bold white text on deep orange.
- Hosting: probably a static export on a free host that allows commercial use
  (Cloudflare Pages / Netlify) — decide in Phase 7.
- GSAP: free (no payment, no licence purchase) under its own no-charge licence —
  confirm with the owner before installing in Phase 3.
