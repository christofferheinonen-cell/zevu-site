import { Bodoni_Moda } from 'next/font/google'

/** Venue lettering in the work section. Preloaded, so import it only from those pages. */
export const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
})
