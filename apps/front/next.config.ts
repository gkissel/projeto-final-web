import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,

  images: {
    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "loremflickr.com" },
      { hostname: "picsum.photos" },
      { hostname: "*.r2.dev" },
    ],
  },
};

export default nextConfig;
