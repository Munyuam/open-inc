import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/systems", destination: "/products", permanent: true },
      { source: "/solutions", destination: "/products", permanent: true },
      { source: "/work", destination: "/products", permanent: true },
      { source: "/about", destination: "/company", permanent: true },
    ];
  },
};

export default nextConfig;
