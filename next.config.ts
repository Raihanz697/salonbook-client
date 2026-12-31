import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  cacheComponents: false,
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }, { protocol: "http", hostname: "**" }] },
};
export default nextConfig;
