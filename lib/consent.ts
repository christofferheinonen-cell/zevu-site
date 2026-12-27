import { CONSENT_KEY, CONSENT_MONTHS } from '@/lib/content/legal'

/** Bump when a new purpose is added: older records are ignored and everyone is asked again. */
const CONSENT_VERSION = 3

export interface Consent {
  analytics: boolean
  marketing: boolean
}

/**
 * The stored choice, or null if there is none, it has expired or it was made
 * for an older version. Version 1 (`{ v: 'granted' | 'denied' }`) covered
 * Google Analytics only and never counts as consent here. Version 2 did not
 * say that Meta can use the data to personalise ads.
 */
export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const { v, analytics, marketing, t } = JSON.parse(raw) as Partial<Consent> & { v?: unknown; t?: number }
    const maxAge = CONSENT_MONTHS * 30 * 24 * 3600 * 1000
    if (v !== CONSENT_VERSION || typeof analytics !== 'boolean' || typeof marketing !== 'boolean') return null
    if (!t || Date.now() - t > maxAge) return null
    return { analytics, marketing }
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

const isAnalyticsCookie = (n: string) => n === '_ga' || n.startsWith('_ga_')
const isMarketingCookie = (n: string) => n === '_fbp' || n === '_fbc'
/** Written to localStorage by Meta's script. */
const MARKETING_STORAGE = ['multiFbc', 'fbcEbpOrigin', 'lastExternalReferrer', 'lastExternalReferrerTime']

/** Remove the cookies (on this host and its parent domains) and storage of every refused purpose. */
export function clearRefused(c: Consent) {
  const names = document.cookie
    .split(';')
    .map(x => x.split('=')[0].trim())
    .filter(n => (!c.analytics && isAnalyticsCookie(n)) || (!c.marketing && isMarketingCookie(n)))
  const parts = location.hostname.split('.')
  const domains = [''] // host-only
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join('.')}`)
  for (const n of names) for (const d of domains) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
  if (!c.marketing) {
    try {
      for (const k of MARKETING_STORAGE) localStorage.removeItem(k)
    } catch {
      /* storage blocked: nothing was stored */
    }
  }
}
