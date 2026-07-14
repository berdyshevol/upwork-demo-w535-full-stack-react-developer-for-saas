import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Parent monorepo has its own lockfile; pin the root to this app.
  turbopack: { root: __dirname },
};

export default nextConfig;
