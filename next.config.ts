import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    '/samples/*': ['./media/*'],
    '/services/*/opengraph-image': ['./public/orcacast-dark.svg'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
  async redirects() {
    const permanent = process.env.PERMANENT_REDIRECTS === 'true';
    return [
      { source: '/services', destination: '/#services', permanent },
      { source: '/use-cases', destination: '/#work', permanent },
      { source: '/pricing', destination: '/#pricing', permanent },
      { source: '/contact', destination: '/#contact', permanent },
    ];
  },
};

export default nextConfig;
