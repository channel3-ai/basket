import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'trychannel3.com',
      },
      {
        protocol: 'https',
        hostname: '**.trychannel3.com',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Enable experimental features for better performance
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
    optimizePackageImports: ['@channel3/sdk', 'lucide-react'],
    staleTimes: {
      // Extend prefetch cache TTL from 30s to 5 minutes for dynamic routes
      dynamic: 300, // 5 minutes in seconds
      static: 300,  // 5 minutes for static routes too
    },
  },
};

export default nextConfig;
