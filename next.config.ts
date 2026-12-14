import type { NextConfig } from "next";

// Static export: `next build` writes a plain HTML/CSS/JS site to out/, which the
// VPS serves exactly like the old hand-written index.html.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
