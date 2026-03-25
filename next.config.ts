import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "*.supabase.co" },
      { hostname: "*.productai.photo" },
      { hostname: "api.productai.photo" },
    ],
  },
};

export default nextConfig;
