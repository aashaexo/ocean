import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // For static exports or platforms that don't support Next.js image optimization
  },
};

export default nextConfig;
