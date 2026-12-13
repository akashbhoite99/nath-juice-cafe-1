/* =====================================================================
   prepare-models.mjs — turns downloaded 3D models into small, fast
   web files.

   Usage
     node scripts/prepare-models.mjs              all models in models.config.mjs
     node scripts/prepare-models.mjs strawberry-a  just one
     node scripts/prepare-models.mjs --in <file.glb|.gltf|folder|.zip> --out <file.glb> [--tris 16000] [--tex 1024]

   What it does, in order
     1. unzips the download if needed and finds the .glb/.gltf inside
     2. removes unused/duplicate data, merges meshes that share a material
     3. reduces triangles to the target (meshoptimizer "simplify")
     4. shrinks textures and converts them to WebP (keeps base colour,
        normal, roughness/metal and AO maps — the PBR set)
     5. centres the model and compresses geometry (Meshopt)
     6. prints a before/after report and warns if total models > 5 MB

   Everything here is free / open source (gltf-transform, meshoptimizer, sharp).
   ===================================================================== */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { center, dedup, flatten, join, meshopt, prune, simplify, textureCompress, weld } from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";
import models from "./models.config.mjs";

const root = path.resolve(import.meta.dirname, "..");
const BUDGET_MB = 5;
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(2) + " MB";

/* ---------- find the model file inside a download ---------- */

function findModelFile(source) {
  let src = path.resolve(root, source);

  // a .zip next to the folder name, or the source itself is a zip
  const zip = src.endsWith(".zip") ? src : fs.existsSync(src + ".zip") ? src + ".zip" : null;
  if (zip && !fs.existsSync(zip.replace(/\.zip$/, ""))) {
    const dest = zip.replace(/\.zip$/, "");
    fs.mkdirSync(dest, { recursive: true });
    console.log(`  unzipping ${path.basename(zip)}`);
    execFileSync("tar", ["-xf", zip, "-C", dest]); // Windows 10+ tar understands .zip
  }
  if (zip) src = zip.replace(/\.zip$/, "");

  if (!fs.existsSync(src)) return null;
  if (fs.statSync(src).isFile()) return src;

  // search the folder (prefer .glb, then .gltf)
  const found = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (/\.(glb|gltf)$/i.test(entry.name)) found.push(p);
    }
  };
  walk(src);
  found.sort((a, b) => (a.endsWith(".glb") ? -1 : 1) - (b.endsWith(".glb") ? -1 : 1));
  return found[0] ?? null;
}

/* ---------- stats ---------- */

function stats(doc) {
  let triangles = 0;
  for (const mesh of doc.getRoot().listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      const count = prim.getIndices()?.getCount() ?? prim.getAttribute("POSITION")?.getCount() ?? 0;
      triangles += Math.round(count / 3);
    }
  }
  const textures = doc
    .getRoot()
    .listTextures()
    .map((t) => {
      const size = t.getSize();
      return `${t.getName() || t.getURI() || "texture"} ${size ? size.join("×") : "?"} (${t.getMimeType()})`;
    });
  return { triangles, textures, meshes: doc.getRoot().listMeshes().length, materials: doc.getRoot().listMaterials().length };
}

/* ---------- main process ---------- */

async function processModel({ name, source, out, triangles = 16000, texture = 1024 }) {
  console.log(`\n▶ ${name}`);
  const file = findModelFile(source);
  if (!file) {
    console.log(`  ⚠ not found: ${source}(.zip) — download it first (see docs/MODELS.md). Skipping.`);
    return null;
  }
  console.log(`  source  ${path.relative(root, file)}`);

  await MeshoptDecoder.ready;
  await MeshoptEncoder.ready;
  await MeshoptSimplifier.ready;

  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder });

  const doc = await io.read(file);
  const before = stats(doc);
  console.log(`  before  ${before.triangles.toLocaleString()} triangles, ${before.meshes} meshes, ${before.materials} materials`);
  before.textures.forEach((t) => console.log(`          · ${t}`));

  const ratio = Math.min(1, triangles / Math.max(1, before.triangles));

  await doc.transform(
    dedup(),
    prune(),
    flatten(), // bake the node tree so meshes can be merged
    join(), // merge meshes that share a material → fewer draw calls
    weld(),
    ...(ratio < 1 ? [simplify({ simplifier: MeshoptSimplifier, ratio, error: 0.002 })] : []),
    textureCompress({ encoder: sharp, targetFormat: "webp", resize: [texture, texture], quality: 85 }),
    center({ pivot: "center" }),
    prune(),
    meshopt({ encoder: MeshoptEncoder, level: "medium" }),
  );

  const outPath = path.resolve(root, out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await io.write(outPath, doc);

  const after = stats(doc);
  console.log(`  after   ${after.triangles.toLocaleString()} triangles, ${after.meshes} meshes, ${after.materials} materials`);
  after.textures.forEach((t) => console.log(`          · ${t}`));
  console.log(`  ✔ wrote ${path.relative(root, outPath)}  (${mb(fs.statSync(outPath).size)})`);
  return outPath;
}

/* ---------- CLI ---------- */

const args = process.argv.slice(2);
const flag = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};

if (flag("--in")) {
  await processModel({
    name: path.basename(flag("--out") ?? "model"),
    source: flag("--in"),
    out: flag("--out") ?? "public/models/model.glb",
    triangles: Number(flag("--tris") ?? 16000),
    texture: Number(flag("--tex") ?? 1024),
  });
} else {
  const only = args[0];
  const list = only ? models.filter((m) => m.name === only) : models;
  if (only && list.length === 0) console.log(`No model named "${only}" in scripts/models.config.mjs`);
  for (const m of list) await processModel(m);
}

// size budget
const modelsDir = path.join(root, "public/models");
if (fs.existsSync(modelsDir)) {
  const total = fs
    .readdirSync(modelsDir)
    .filter((f) => f.endsWith(".glb"))
    .reduce((sum, f) => sum + fs.statSync(path.join(modelsDir, f)).size, 0);
  console.log(`\nTotal in public/models: ${mb(total)} (budget ${BUDGET_MB} MB)${total > BUDGET_MB * 1024 * 1024 ? "  ⚠ OVER BUDGET" : ""}`);
}
