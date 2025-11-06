import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['johnstownclothing.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'johnstownclothing.com',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
};

export default nextConfig;
