import { Fraunces, Inter_Tight } from 'next/font/google'

/*
 * The same fonts as lib/fonts.ts, for the work section. Fraunces is only used there for the logo and the closing
 * line, and its two files (270 KB) would compete with the photo on phones, so it isn't preloaded.
 */
export const frauncesLazy = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT', 'WONK'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
  preload: false,
})

export const interTightWork = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter-tight',
  display: 'swap',
})
