import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* STATIC SITE: `npm run build` writes plain HTML/CSS/JS/images to out/,
     which any static host (e.g. Render Static Site) can serve.
     No Node server is needed at run time. */
  output: "export",
  // Next's image optimiser needs a server, so images are served as they
  // are. The menu photos are already resized and compressed (1200×900 WebP).
  images: { unoptimized: true },
  // /credits is written as /credits/index.html, which static hosts serve
  // at /credits/ without any server rules.
  trailingSlash: true,

  // cacheComponents and partialPrefetching are NOT supported with
  // output: "export" (see node_modules/next/dist/docs/app/guides/static-exports.md),
  // so they are switched off. The site has no server data, so nothing changes.
  cacheComponents: false,
  partialPrefetching: false,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
