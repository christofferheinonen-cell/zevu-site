import { SITE_NAME, absoluteUrl } from '@/lib/seo'
import type { Locale } from '@/lib/content/types'

/** Zevu's own public profiles, for the schema's sameAs. Only add profiles the owner has confirmed. */
export const PROFILES = ['https://www.instagram.com/zevu.cc/']

export const BUSINESS_DESCRIPTION: Record<Locale, string> = {
  en: 'Zevu is a web design studio for restaurants, bars and cafés in Spain, working in English and Spanish.',
  es: 'Zevu es un estudio de diseño web para restaurantes, bares y cafeterías en España, que trabaja en español e inglés.',
}

/** The one id for Zevu in structured data. SiteShell holds the full record; everything else points to it. */
export const BUSINESS_ID = 'https://www.zevu.cc/#business'

/** Reference to Zevu from other schema. */
export const businessRef = (type: 'ProfessionalService' | 'Organization') => ({
  '@type': type,
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  url: absoluteUrl('/'),
})
