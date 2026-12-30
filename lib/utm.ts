/** The label on our ad links (utm_* in the address). Shared by the forms, /api/leads and the admin. */
export const UTM_KEYS = ['source', 'medium', 'campaign', 'content'] as const
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>

const VALUE_RE = /^[A-Za-z0-9_.-]{1,100}$/

/** Keeps the valid values and drops the rest. Returns null if nothing is left. Never throws, whatever it is given. */
export function cleanUtm(raw: unknown): Utm | null {
  if (!raw || typeof raw !== 'object') return null
  const out: Utm = {}
  for (const k of UTM_KEYS) {
    const v = (raw as Record<string, unknown>)[k]
    if (typeof v === 'string' && VALUE_RE.test(v)) out[k] = v
  }
  return Object.keys(out).length ? out : null
}

/**
 * "Meta ad, <ad>" only for the source and medium our Meta ads use; any other label is shown as it is.
 * `undefined` is an enquiry saved before labels were recorded, so nothing is known about it.
 */
export function cameFrom(utm: Utm | null | undefined): string {
  if (utm === undefined) return 'not recorded'
  if (!utm) return 'not from a labelled link'
  if (utm.source === 'meta' && utm.medium === 'paid_social') return `Meta ad, ${utm.content ?? 'ad name missing'}`
  return UTM_KEYS.filter(k => utm[k]).map(k => `${k}: ${utm[k]}`).join(', ')
}
