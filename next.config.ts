import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  
  // 1. ESLint Errors ko ignore karne ke liye
  eslint: {
    ignoreDuringBuilds: true,
  },

  // 2. TypeScript Errors ko ignore karne ke liye
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;