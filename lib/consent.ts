import { CONSENT_KEY, CONSENT_MONTHS } from '@/lib/content/legal'

/** Bump when a new purpose is added: people who accepted before are asked again. */
const CONSENT_VERSION = 4

/** `analytics` is "Statistics" in the banner (Google Analytics), `marketing` is "Advertising" (Google Ads and Meta). */
export interface Consent {
  analytics: boolean
  marketing: boolean
}

/**
 * The stored choice, or null if there is none, it has expired or it no longer counts.
 * Until version 3, Google Ads was not mentioned: refusing both ("Essentials only") still counts
 * until it expires, but accepting either one doesn't.
 */
export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const { v, analytics, marketing, t } = JSON.parse(raw) as Record<string, unknown>
    const maxAge = CONSENT_MONTHS * 30 * 24 * 3600 * 1000
    if (typeof t !== 'number' || Date.now() - t > maxAge) return null
    if (typeof analytics !== 'boolean' || typeof marketing !== 'boolean') return null
    return v === CONSENT_VERSION || (!analytics && !marketing) ? { analytics, marketing } : null
  } catch {
    return null
  }
}

export function writeConsent(c: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: CONSENT_VERSION, analytics: c.analytics, marketing: c.marketing, t: Date.now() }))
  } catch {
    /* storage blocked: the choice holds for this page view only */
  }
}

const ANALYTICS_COOKIE = /^_ga(_.+)?$/
/** Google Ads (_gcl, _gac) and Meta (_fbp, _fbc). */
const MARKETING_COOKIE = /^(_gcl_.+|_gac_.+|_fbp|_fbc)$/
/** Written to localStorage by Google's and Meta's scripts. */
const MARKETING_STORAGE = ['_gcl_ls', 'multiFbc', 'fbcEbpOrigin', 'lastExternalReferrer', 'lastExternalReferrerTime']

/** Remove the cookies (on this host and its parent domains) and storage of every purpose that is not accepted. */
export function clearRefused(c: Consent) {
  const names = document.cookie
    .split(';')
    .map(x => x.split('=')[0].trim())
    .filter(n => (!c.analytics && ANALYTICS_COOKIE.test(n)) || (!c.marketing && MARKETING_COOKIE.test(n)))
  const parts = location.hostname.split('.')
  const domains = [''] // host-only
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join('.')}`)
  for (const n of names) for (const d of domains) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
  if (c.marketing) return
  try {
    for (const k of MARKETING_STORAGE) localStorage.removeItem(k)
  } catch {
    /* storage blocked: nothing was stored */
  }
}
