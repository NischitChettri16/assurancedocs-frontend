import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/media/**",
      },

      // Production Django/Render backend
      {
        protocol: "https",
        hostname: "YOUR-BACKEND.onrender.com",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;