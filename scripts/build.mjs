/* Builds everything the theme needs. The results are plain files, so the web
   server never needs Node:
     hero-src/  → theme/nath-juice-cafe/assets/js/hero*.js
     styles.css → theme/nath-juice-cafe/assets/css/theme.css  */
import { build } from "esbuild";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const assets = "theme/nath-juice-cafe/assets";
rmSync(`${assets}/js/hero`, { recursive: true, force: true });

await build({
  entryPoints: { main: "hero-src/src/main.ts" },
  outdir: `${assets}/js/hero`,
  chunkNames: "[name]-[hash]",
  bundle: true,
  splitting: true,
  format: "esm",
  minify: true,
  target: "es2022",
  legalComments: "none",
  tsconfig: "hero-src/tsconfig.json",
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
});

mkdirSync(`${assets}/fonts`, { recursive: true });
for (const w of [400, 500, 600, 700]) cpSync(`node_modules/@fontsource/poppins/files/poppins-latin-${w}-normal.woff2`, `${assets}/fonts/poppins-${w}.woff2`);
cpSync("node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2", `${assets}/fonts/anton-400.woff2`);
for (const w of [400, 600, 700]) cpSync(`node_modules/@fontsource/mukta/files/mukta-devanagari-${w}-normal.woff2`, `${assets}/fonts/mukta-${w}.woff2`);

const css = spawnSync(process.execPath, ["node_modules/@tailwindcss/cli/dist/index.mjs", "-i", "hero-src/styles.css", "-o", `${assets}/css/theme.css`, "--minify"], { stdio: ["ignore", "ignore", "inherit"] });
if (css.status) process.exit(css.status);

for (const f of readdirSync(`${assets}/js/hero`)) console.log(f, (statSync(join(`${assets}/js/hero`, f)).size / 1024).toFixed(0), "KB");
console.log("theme.css", (statSync(`${assets}/css/theme.css`).size / 1024).toFixed(0), "KB");
