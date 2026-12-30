import { getContent } from './index'
import type { ConceptKey, Locale, QA } from './types'

/** Wording shared by the local pages (Málaga, Costa del Sol, Costa Blanca, Mallorca). The pages themselves are listed in areas.ts. */

/** Text, or text with a link to the INE table in the middle: before, link text, after. */
export type SourcedText = string | [string, string, string]

export interface AreaContent {
  path: string
  metaTitle: string
  metaDescription: string
  crumb: string
  headline: [string, string]
  intro: string
  /** The design at the top: a concept drawn in code, or the website screenshot from a case study. */
  hero: { concept: ConceptKey } | { caseSlug: string; kind: string }
  local: { eyebrow: string; title: [string, string]; lede: string; items: { title: string; body: SourcedText }[] }
  concepts: ConceptKey[]
  faqs: QA[]
  /** Links to the cost article and the work section, on the pages that have them. */
  more?: { before: string; text: string; after: string; href: string; work: string }
}

/** Residents by nationality, province and year. Both links open the same table. */
export const INE_TABLE: Record<Locale, string> = {
  en: 'https://www.ine.es/jaxiT3/Tabla.htm?t=66323&L=1',
  es: 'https://www.ine.es/jaxiT3/Tabla.htm?t=66323',
}

/** The three package prices, without the "From" of an open-ended one. */
export const areaPrices = (locale: Locale) => getContent(locale).menu.items.map(i => i.price)

export const AREA_SHARED: Record<Locale, {
  concepts: { eyebrow: string; title: [string, string]; lede: string }
}> = {
  en: {
    concepts: { eyebrow: 'Concepts', title: ['Imaginary venues,', 'real designs.'], lede: 'These are concepts, not client work.' },
  },
  es: {
    concepts: { eyebrow: 'Conceptos', title: ['Locales imaginarios,', 'diseños de verdad.'], lede: 'Son conceptos, no trabajos para clientes.' },
  },
}
