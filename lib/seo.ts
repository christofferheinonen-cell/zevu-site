import type { Metadata } from 'next'

/**
 * Canonical site origin. Defaults to the production domain but can be
 * overridden per-environment via NEXT_PUBLIC_SITE_URL (e.g. preview deploys).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.zevu.cc'
).replace(/\/$/, '')

export const SITE_NAME = 'Zevu'
export const DEFAULT_TITLE = 'Zevu — Websites for restaurants, bars & coffee shops in Spain'
export const DEFAULT_DESCRIPTION =
  'A small design studio in Spain building fast, beautiful websites for restaurants, bars and coffee shops — menus you can edit, bookings that land in your inbox, and a Google profile that shows up.'
export const LOCALE = 'en_GB'
export const CONTACT_EMAIL = 'hey@zevu.cc'

/**
 * WhatsApp number in international format without "+" or spaces, used for
 * wa.me click-to-chat links. NEXT_PUBLIC_WHATSAPP overrides the default.
 */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP || '358505700752'
/** The same number formatted for display. */
export const PHONE_DISPLAY = '+358 50 570 0752'

/** The legal entity behind Zevu (shown in the legal notice, privacy policy and footers). */
export const OWNER = {
  name: 'Chris Group TMI',
  form: 'toiminimi',
  businessId: '3339449-9',
  address: 'Valkonauhantie 4, 02700 Kauniainen, Finland',
  addressEs: 'Valkonauhantie 4, 02700 Kauniainen, Finlandia',
}

/** Google Analytics 4 measurement ID (overridable via NEXT_PUBLIC_GA_ID). */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? 'G-38XEQS2TW3'

/** Meta Pixel ID (overridable via NEXT_PUBLIC_META_PIXEL_ID; set it empty to turn the pixel off). */
const LIVE_PIXEL_ID = '1694411069364257'
const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? LIVE_PIXEL_ID
/** Preview deployments never use the live pixel, so testing there can't add events to the ads. */
export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_DEPLOY_ENV === 'preview' && pixelId === LIVE_PIXEL_ID ? '' : pixelId

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return clean === '/' ? SITE_URL : `${SITE_URL}${clean}`
}

interface PageMetaInput {
  title?: string
  description?: string
  /** Site-relative path, used for the canonical URL. */
  path: string
  /** Site-relative or absolute image URLs for Open Graph / Twitter. */
  images?: string[]
  type?: 'website' | 'article'
  publishedTime?: string
  /** Open Graph locale, e.g. es_ES. Defaults to the English locale. */
  locale?: string
  /** Equivalent pages in other languages, for hreflang. */
  languages?: { en: string; es: string }
}

/**
 * Build per-page metadata with a canonical URL plus Open Graph and Twitter
 * cards. When `images` is omitted, the file-based default
 * (app/opengraph-image.tsx) is used automatically by Next.js.
 */
export function buildMetadata({
  title,
  description,
  path,
  images,
  type = 'website',
  publishedTime,
  locale = LOCALE,
  languages,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path)
  const desc = description ?? DEFAULT_DESCRIPTION
  const resolvedImages = images?.map(img =>
    img.startsWith('http') ? img : absoluteUrl(img)
  )

  return {
    title,
    description: desc,
    alternates: {
      canonical: url,
      ...(languages
        ? { languages: { en: absoluteUrl(languages.en), es: absoluteUrl(languages.es), 'x-default': absoluteUrl(languages.en) } }
        : {}),
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title: title ?? DEFAULT_TITLE,
      description: desc,
      locale,
      ...(resolvedImages ? { images: resolvedImages } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: title ?? DEFAULT_TITLE,
      description: desc,
      ...(resolvedImages ? { images: resolvedImages } : {}),
    },
  }
}
