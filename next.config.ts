import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "queuehub.app",
        pathname:
          "/wp-content/uploads/2024/05/6mwFMNFW3xQeAVURz2gLQP2TeVvdKoxQDmwerJzJkVvB-18.png",
      },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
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
