import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    // Local images served from /public are allowed by default
  },
};

export default nextConfig;
