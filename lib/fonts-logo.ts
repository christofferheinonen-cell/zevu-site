import localFont from 'next/font/local'

/** The letters of the "zevu." wordmark only: Fraunces italic 420 (opsz 144, SOFT 100, WONK 1), under 2 KB. */
export const logoFont = localFont({
  src: './fonts/zevu-logo.woff2',
  weight: '420',
  style: 'italic',
  variable: '--font-logo',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})
