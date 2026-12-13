/* =====================================================================
   capture-hero.mjs — photographs the finished 3D milkshake and saves it
   as public/images/hero-milkshake.webp (transparent background).

   That image is the "still" hero shown to visitors who have "reduce
   motion" switched on, whose device has no WebGL, or that is too slow.
   Re-run it after changing the 3D scene or adding the real models, so
   the still version always matches.

   Usage (with the dev server running on port 3000):
     node scripts/capture-hero.mjs
   Uses the Chrome or Edge already installed on this computer.
   ===================================================================== */

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const url = process.argv[2] ?? "http://localhost:3000/?tier=high&capture";
const root = path.resolve(import.meta.dirname, "..");
const rawPng = path.join(root, "assets/hero/hero-milkshake-raw.png");
const out = path.join(root, "public/images/hero-milkshake.webp");

const browsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error("Chrome or Edge not found — install one, or add its path to the list in this script.");

mkdirSync(path.dirname(rawPng), { recursive: true });
mkdirSync(path.dirname(out), { recursive: true });

console.log(`Rendering ${url} …`);
const run = spawnSync(
  browser,
  [
    "--headless=new",
    "--hide-scrollbars",
    "--window-size=1400,900",
    "--force-device-scale-factor=2",
    "--default-background-color=00000000", // transparent page background
    "--use-angle=swiftshader", // software WebGL so it works without a GPU
    "--enable-unsafe-swiftshader",
    "--virtual-time-budget=20000", // let the scene load and settle
    `--screenshot=${rawPng}`,
    url,
  ],
  { stdio: "inherit", timeout: 180_000 },
);
if (run.status !== 0 || !existsSync(rawPng)) throw new Error("Screenshot failed.");

// crop to the milkshake (everything around it is transparent), then compress
const info = await sharp(rawPng)
  .trim({ threshold: 1 })
  .resize({ height: 1000, withoutEnlargement: true })
  .webp({ quality: 82, alphaQuality: 90, effort: 6 })
  .toFile(out);
console.log(`Saved ${path.relative(root, out)} — ${info.width}×${info.height}, ${(info.size / 1024).toFixed(0)} KB`);
