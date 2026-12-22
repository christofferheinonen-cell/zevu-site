'use client'
import Script from 'next/script'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CONSENT_KEY, CONSENT_MONTHS, LEGAL_UI, legalPath } from '@/lib/content/legal'
import type { Locale } from '@/lib/content'

type Choice = 'granted' | 'denied'
export const OPEN_EVENT = 'zv:cookie-settings'

function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const { v, t } = JSON.parse(raw) as { v: Choice; t: number }
    const maxAge = CONSENT_MONTHS * 30 * 24 * 3600 * 1000
    if ((v !== 'granted' && v !== 'denied') || !t || Date.now() - t > maxAge) return null
    return v
  } catch {
    return null
  }
}

/** Remove Google Analytics cookies (_ga, _ga_<id>) on this host and its parent domains. */
function clearAnalyticsCookies() {
  const names = document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n === '_ga' || n.startsWith('_ga_'))
  const parts = location.hostname.split('.')
  const domains = [''] // host-only
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join('.')}`)
  for (const n of names) for (const d of domains) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
}

/**
 * Cookie banner (AEPD guidance): Google Analytics is not loaded, and sets no
 * cookies, until the visitor clicks Accept. Accept and Reject have equal
 * weight. The choice is kept for CONSENT_MONTHS, and the footer's "Cookie
 * settings" link reopens the banner to change it.
 */
export default function CookieConsent({ locale, gaId }: { locale: Locale; gaId: string }) {
  const t = LEGAL_UI[locale].banner
  const [choice, setChoice] = useState<Choice | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const c = readChoice()
    setChoice(c)
    setOpen(c === null)
    const onOpen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOpen)
  }, [])

  function decide(v: Choice) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ v, t: Date.now() }))
    } catch {
      /* storage blocked: the choice holds for this page view only */
    }
    setOpen(false)
    if (v === 'denied' && choice === 'granted') {
      // Withdrawal: stop the already-loaded tag, remove its cookies, start clean.
      ;(window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = true
      clearAnalyticsCookies()
      location.reload()
      return
    }
    setChoice(v)
  }

  return (
    <>
      {open ? (
        <div className="zv-consent" role="dialog" aria-label={t.label} aria-live="polite">
          <div className="zv-consent-in">
            <p>
              <b>{t.title}.</b> {t.body}{' '}
              <Link href={legalPath(locale, 'cookies')}>{t.policy}</Link>
            </p>
            <div className="zv-consent-btns">
              <button type="button" className="zv-consent-btn" onClick={() => decide('denied')}>{t.reject}</button>
              <button type="button" className="zv-consent-btn" onClick={() => decide('granted')}>{t.accept}</button>
            </div>
          </div>
        </div>
      ) : null}
      {choice === 'granted' && gaId ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
          </Script>
        </>
      ) : null}
    </>
  )
}

/** Footer link that reopens the cookie banner. */
export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" className={className ?? 'zv-cookie-settings'} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  )
}
