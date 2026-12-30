'use client'
import { cleanUtm, type Utm } from '@/lib/utm'

/*
 * Read once, when the first page loads, and kept only in this variable: it survives client-side navigation and is
 * gone after a reload. Never put it in cookies or browser storage, as it is read without cookie consent. Read only these four values, never
 * fbclid, the full address or the referrer.
 */
const label: Utm | null = typeof window === 'undefined' ? null : read()

function read(): Utm | null {
  const q = new URLSearchParams(window.location.search)
  return cleanUtm({ source: q.get('utm_source'), medium: q.get('utm_medium'), campaign: q.get('utm_campaign'), content: q.get('utm_content') })
}

/** Spread into the body of a form sent to /api/leads. Empty without a label. */
export function adLabel(): { utm?: Utm } {
  return label ? { utm: label } : {}
}

/** Renders nothing. In the root layout, so the label is read on whichever page the visitor lands on. */
export default function AdLabel() {
  return null
}
