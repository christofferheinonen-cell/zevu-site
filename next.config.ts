import type { NextConfig } from 'next'

const SECURITY_HEADERS = [
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
]

// Don't also disallow /preview in robots.txt: crawlers must be able to read the noindex.
const PREVIEW_HEADERS = [
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
  { key: 'Cache-Control', value: 'public, max-age=300' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Vercel's "production" or "preview", for lib/seo.ts. Empty in local builds.
  env: { NEXT_PUBLIC_DEPLOY_ENV: process.env.VERCEL_ENV ?? '' },
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY_HEADERS },
      { source: '/preview/:path*', headers: PREVIEW_HEADERS },
    ]
  },
  // Lead previews are plain static pages in public/preview/<slug>/index.html.
  async rewrites() {
    return [
      { source: '/preview/:slug', destination: '/preview/:slug/index.html' },
      { source: '/preview/:slug/:page([a-z0-9-]+)', destination: '/preview/:slug/:page/index.html' },
    ]
  },
  async redirects() {
    return [
      { source: '/preview', destination: '/', permanent: false },
    ]
  },
}

export default nextConfig
