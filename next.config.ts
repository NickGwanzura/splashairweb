import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
    // Allow local placeholder images during development
    unoptimized: false,
  },
  experimental: {},
};

export default nextConfig;
