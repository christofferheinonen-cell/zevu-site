import type { AreaContent } from './area-shared'
import { MALAGA } from './malaga'
import { COSTA_DEL_SOL } from './costa-del-sol'
import { COSTA_BLANCA } from './costa-blanca'
import { MALLORCA } from './mallorca'
import type { Locale } from './types'

/** The local pages, in the order they are listed in the footer. */
export type AreaKey = 'malaga' | 'costa-del-sol' | 'costa-blanca' | 'mallorca'

export interface Area {
  key: AreaKey
  /** Name and type for the schema's areaServed. */
  schema: { '@type': 'City' | 'Place'; name: string }
  /** The place with its preposition, as link text. */
  inArea: Record<Locale, string>
  content: Record<Locale, AreaContent>
}

export const AREAS: Area[] = [
  { key: 'malaga', schema: { '@type': 'City', name: 'Málaga' }, inArea: { en: 'in Málaga', es: 'en Málaga' }, content: MALAGA },
  { key: 'costa-del-sol', schema: { '@type': 'Place', name: 'Costa del Sol' }, inArea: { en: 'on the Costa del Sol', es: 'en la Costa del Sol' }, content: COSTA_DEL_SOL },
  { key: 'costa-blanca', schema: { '@type': 'Place', name: 'Costa Blanca' }, inArea: { en: 'on the Costa Blanca', es: 'en la Costa Blanca' }, content: COSTA_BLANCA },
  { key: 'mallorca', schema: { '@type': 'Place', name: 'Mallorca' }, inArea: { en: 'in Mallorca', es: 'en Mallorca' }, content: MALLORCA },
]

export const AREA_UI: Record<Locale, { footer: string; sector: string; others: string; and: string; or: string }> = {
  en: {
    footer: 'Areas',
    sector: 'Is your place in one of these areas? Read about restaurant website design',
    others: 'We also have pages for restaurants',
    and: 'and',
    or: 'or',
  },
  es: {
    footer: 'Zonas',
    sector: '¿Tu local está en una de estas zonas? Lee sobre diseño web para restaurantes',
    others: 'También tenemos páginas para restaurantes',
    and: 'y',
    or: 'o',
  },
}

/** [en, es] path pairs, for the language switch and the sitemap. */
export const AREA_PAIRS: [string, string][] = AREAS.map(a => [a.content.en.path, a.content.es.path])
