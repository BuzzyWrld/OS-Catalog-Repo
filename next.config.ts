import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Local images served from /public — no remote domains needed
    localPatterns: [
      {
        pathname: '/images/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
