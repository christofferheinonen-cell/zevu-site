import { Bodoni_Moda } from 'next/font/google'

/** Venue lettering in the work section. Preloaded, so import it only from those pages. */
export const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-bodoni',
  display: 'swap',
})

/** The italic is only used further down the page, so it isn't preloaded. */
export const bodoniItalic = Bodoni_Moda({
  subsets: ['latin'],
  axes: ['opsz'],
  style: 'italic',
  variable: '--font-bodoni-italic',
  display: 'swap',
  preload: false,
})
