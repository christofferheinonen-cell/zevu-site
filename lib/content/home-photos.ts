import type { ConceptKey, Locale } from './types'
import type { WorkPhoto } from './work'

/** Photos on the homepage, in public/work/. The files are already cropped to the shape they are shown in. */
const photo = (file: string, height: number, alt: string): WorkPhoto => ({ file, widths: [400, 600, 800, 1080], width: 1080, height, pos: '50% 50%', alt })

export const HOME_PHOTOS: Record<Locale, { hero: WorkPhoto; cards: Partial<Record<ConceptKey, WorkPhoto>> }> = {
  en: {
    hero: photo('almendro-wall', 1350, 'White tiled café wall with the name “almendro” in blue and “07:30” in large pink numbers, above two takeaway coffees'),
    cards: {
      almendro: photo('almendro-cup', 1350, 'White takeaway coffee cup with the name “almendro” and the words “Coffee and departures” in blue'),
      raiz: photo('raiz-wall', 1080, 'Wine bar with the name “Raíz” in dark red on the wall, two wine glasses and a vase of dried branches on the counter'),
    },
  },
  es: {
    hero: photo('almendro-wall', 1350, 'Pared de azulejos blancos de una cafetería con el nombre “almendro” en azul y “07:30” en grandes números rosas, sobre dos cafés para llevar'),
    cards: {
      almendro: photo('almendro-cup', 1350, 'Vaso blanco de café para llevar con el nombre “almendro” y las palabras “Coffee and departures” en azul'),
      raiz: photo('raiz-wall', 1080, 'Bar de vinos con el nombre “Raíz” en rojo oscuro en la pared, dos copas y un jarrón con ramas secas sobre la barra'),
    },
  },
}
