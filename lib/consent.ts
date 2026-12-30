import { CONSENT_KEY, CONSENT_MONTHS } from '@/lib/content/legal'

/** Bump when a new purpose is added: people who accepted before are asked again. */
const CONSENT_VERSION = 4

/** One answer for Google Analytics, Google Ads and the Meta Pixel together. */
export type Choice = 'accepted' | 'declined'

/**
 * The stored answer, or null if there is none, it has expired or it no longer counts.
 * Until version 3 there were two choices, `analytics` and `marketing`, and Google Ads was not
 * mentioned. Refusing both ("Essentials only") still counts as declined until it expires; accepting
 * either one doesn't count as an answer to this version.
 */
export function readConsent(): Choice | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const { v, choice, analytics, marketing, t } = JSON.parse(raw) as Record<string, unknown>
    const maxAge = CONSENT_MONTHS * 30 * 24 * 3600 * 1000
    if (typeof t !== 'number' || Date.now() - t > maxAge) return null
    if (v === CONSENT_VERSION) return choice === 'accepted' || choice === 'declined' ? choice : null
    return analytics === false && marketing === false ? 'declined' : null
  } catch {
    return null
  }
}

export function writeConsent(choice: Choice) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: CONSENT_VERSION, choice, t: Date.now() }))
  } catch {
    /* storage blocked: the choice holds for this page view only */
  }
}

/** Google Analytics (_ga), Google Ads (_gcl, _gac) and Meta (_fbp, _fbc). */
const OPTIONAL_COOKIE = /^(_ga|_ga_.+|_gcl_.+|_gac_.+|_fbp|_fbc)$/
/** Written to localStorage by Google's and Meta's scripts. */
const OPTIONAL_STORAGE = ['_gcl_ls', 'multiFbc', 'fbcEbpOrigin', 'lastExternalReferrer', 'lastExternalReferrerTime']

/** Remove every optional cookie (on this host and its parent domains) and storage item. */
export function clearOptional() {
  const names = document.cookie
    .split(';')
    .map(x => x.split('=')[0].trim())
    .filter(n => OPTIONAL_COOKIE.test(n))
  const parts = location.hostname.split('.')
  const domains = [''] // host-only
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join('.')}`)
  for (const n of names) for (const d of domains) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
  try {
    for (const k of OPTIONAL_STORAGE) localStorage.removeItem(k)
  } catch {
    /* storage blocked: nothing was stored */
  }
}
