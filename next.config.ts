import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 is the Next default. 90 keeps text in the A4 screenshots intact.
    // 2400 covers a 29.7cm-wide image on a 2x screen without jumping to 3840.
    qualities: [75, 90],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2400, 3840],
  },
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
