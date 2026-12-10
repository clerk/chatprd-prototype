import type { NextConfig } from "next"

// cacheComponents is off: its prerender checks block @clerk/mosaic 0.19.0
// (MosaicProvider reads `new Date()` in render) and the placeholder [section] routes.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
