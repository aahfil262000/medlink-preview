import type { NextConfig } from "next";

// Landing-preview branch only. Statically exports the landing for GitHub Pages
// at https://aahfil262000.github.io/medlink-preview/. Pushed to the separate
// public aahfil262000/medlink-preview repo because Pages doesn't work on
// private repos on GitHub Free. Do NOT merge this config to main on the
// medlink repo — the full app needs server runtime.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/medlink-preview",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
