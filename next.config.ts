import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: "/logoforge",
  assetPrefix: "/logoforge",
};

export default nextConfig;
