import { Fraunces, Inter_Tight } from 'next/font/google'

/** Zevu's one typeface: 500 for headings, 400 for text. The heavier weights are for the venues' designs. */
export const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter-tight',
  display: 'swap',
})

/** Only for the venues' own designs (and the admin). Not preloaded, so pages without them never download it. */
export const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT', 'WONK'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
  preload: false,
})
