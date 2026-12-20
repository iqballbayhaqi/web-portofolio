import type { NextConfig } from "next";

// Static export: `next build` writes a plain HTML/CSS/JS site to out/, which the
// VPS serves exactly like the old hand-written index.html.
const nextConfig: NextConfig = {
  output: "export",
  // /project/komikhub/ is written as project/komikhub/index.html, which nginx's
  // `try_files $uri $uri/ =404` serves without any extra rewrite rules.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
