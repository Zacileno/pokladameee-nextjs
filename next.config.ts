import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  async redirects() {
    return [
      {
        // FAQ přejmenováno na Časté dotazy (2026-11-19) — staré odkazy a Google vedou na novou adresu
        source: '/faq',
        destination: '/caste-dotazy',
        permanent: true,
      },
      {
        // Kariéra přesunuta na rostemeee.cz jako u ostatních webů eee group (2026-12-08)
        source: '/kariera/pokladac-vinylove-podlahy-msk',
        destination: 'https://www.rostemeee.cz/pozice/podlahar-vinylove-podlahy-msk',
        permanent: true,
      },
      {
        source: '/kariera',
        destination: 'https://www.rostemeee.cz/',
        permanent: true,
      },
      {
        // Detail pozice má na rostemeee.cz stejný slug: /kariera/<slug> -> /pozice/<slug>
        source: '/kariera/:slug',
        destination: 'https://www.rostemeee.cz/pozice/:slug',
        permanent: true,
      },
      {
        // „Podlahy na míru“ přejmenováno na „Pro koho pokládámeee“ (2026-12-03)
        source: '/co-pokladame',
        destination: '/pro-koho-pokladame',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default nextConfig;
