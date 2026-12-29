import type { Locale } from '../types'

/** Sites with a working concept website. The key is the case study's slug. */
export const CONCEPT_SITES = ['ondina', 'raiz'] as const
export type ConceptSite = (typeof CONCEPT_SITES)[number]

export const sitePath = (locale: Locale, slug: string) => (locale === 'es' ? `/es/proyectos/${slug}/web` : `/work/${slug}/website`)

/** The strip at the bottom of every concept site. It must stay: it says that the venue is imaginary. */
export const CONCEPT_BAR: Record<Locale, { skip: string; note: (name: string) => string; back: string; cta: string }> = {
  en: { skip: 'Skip to content', note: name => `${name} is an imaginary venue. Concept by Zevu.`, back: 'About the concept', cta: 'Get my free preview' },
  es: { skip: 'Saltar al contenido', note: name => `${name} es un local imaginario. Concepto de Zevu.`, back: 'Sobre el concepto', cta: 'Quiero mi vista previa gratis' },
}
