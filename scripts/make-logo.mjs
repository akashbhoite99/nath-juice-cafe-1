/* =====================================================================
   make-logo.mjs — turns the master logo into small web files.

   Run:  node scripts/make-logo.mjs

   Input : assets/logo/nath_juice_and_cafe_logo.svg  (SVG with a PNG inside)
           or any .png/.jpg passed as the first argument.
   Output: public/logo.webp        256 px  (header, footer)
           public/logo-512.webp    512 px  (loading screen, larger uses)
           src/app/icon.png        512 px  (browser tab icon)
           src/app/apple-icon.png  180 px  (iPhone home screen, white bg)

   The white square around the round badge is made transparent by
   "flood filling" from the image edges, so white letters INSIDE the
   badge are kept.
   ===================================================================== */

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const input = process.argv[2] ?? path.join(root, "assets/logo/nath_juice_and_cafe_logo.svg");

// 1. Load the source pixels (pull the embedded PNG out of an SVG wrapper)
let source = fs.readFileSync(input);
if (input.endsWith(".svg")) {
  const match = source.toString("utf8").match(/base64,([^"']+)/);
  if (!match) throw new Error("No embedded image found in the SVG.");
  source = Buffer.from(match[1], "base64");
}

const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;

// 2. Flood fill from the edges through light pixels → transparent
const LIGHT = 170; // a pixel counts as "background" if its darkest channel is above this
const SOLID = 245; // above this it becomes fully transparent; between, partly (soft edge)
const minChannel = (i) => Math.min(data[i], data[i + 1], data[i + 2]);
const seen = new Uint8Array(w * h);
const stack = [];
for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);

while (stack.length) {
  const p = stack.pop();
  if (seen[p]) continue;
  seen[p] = 1;
  const i = p * 4;
  const m = minChannel(i);
  if (m < LIGHT) continue; // reached the badge — stop here
  // fade alpha from 255 (at LIGHT) to 0 (at SOLID)
  data[i + 3] = Math.round(255 * Math.min(1, Math.max(0, (SOLID - m) / (SOLID - LIGHT))));
  const x = p % w;
  if (x > 0) stack.push(p - 1);
  if (x < w - 1) stack.push(p + 1);
  if (p >= w) stack.push(p - w);
  if (p < w * (h - 1)) stack.push(p + w);
}

const cutout = sharp(data, { raw: { width: w, height: h, channels: 4 } }).png();
const base = await cutout.toBuffer();

// 3. Export the sizes we need
const out = (p) => path.join(root, p);
await sharp(base).resize(256).webp({ quality: 88 }).toFile(out("public/logo.webp"));
await sharp(base).resize(512).webp({ quality: 88 }).toFile(out("public/logo-512.webp"));
await sharp(base).resize(512).png({ compressionLevel: 9, palette: true }).toFile(out("src/app/icon.png"));
await sharp(base)
  .resize(160)
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: "#ffffff" })
  .flatten({ background: "#ffffff" })
  .png()
  .toFile(out("src/app/apple-icon.png"));

for (const f of ["public/logo.webp", "public/logo-512.webp", "src/app/icon.png", "src/app/apple-icon.png"]) {
  console.log(f.padEnd(24), (fs.statSync(out(f)).size / 1024).toFixed(1), "KB");
}
