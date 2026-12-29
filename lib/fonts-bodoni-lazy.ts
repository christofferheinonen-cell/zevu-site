import { Bodoni_Moda } from 'next/font/google'

/** The same lettering for the Raíz card on the homepage: far down the page, so it isn't preloaded. */
export const bodoniLazy = Bodoni_Moda({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
  preload: false,
})
