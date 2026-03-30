import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/barsito57",
  assetPrefix: "/barsito57/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
