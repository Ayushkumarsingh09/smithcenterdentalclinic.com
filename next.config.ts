import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.smithcenterdentalclinic.com",
      },
      {
        protocol: "https",
        hostname: "www.mindendentalclinic.com",
      },
    ],
  },
};

export default nextConfig;
