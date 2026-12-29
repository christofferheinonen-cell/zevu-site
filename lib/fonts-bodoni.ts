import { Bodoni_Moda } from 'next/font/google'

/** Venue lettering in the work section. Not preloaded: Next.js would preload it on every other page too, where nothing uses it. */
export const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-bodoni',
  display: 'swap',
  preload: false,
})

export const bodoniItalic = Bodoni_Moda({
  subsets: ['latin'],
  axes: ['opsz'],
  style: 'italic',
  variable: '--font-bodoni-italic',
  display: 'swap',
  preload: false,
})
