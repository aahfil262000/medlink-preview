import type { NextConfig } from "next";

// Landing-preview branch only. Statically exports the landing for GitHub Pages
// at https://aahfil262000.github.io/medlink/. Do NOT merge this config to main
// — the full app needs server runtime.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/medlink",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
