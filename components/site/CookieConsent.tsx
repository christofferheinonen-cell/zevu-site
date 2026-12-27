'use client'
import Script from 'next/script'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { clearRefused, readConsent, writeConsent, type Consent } from '@/lib/consent'
import { CONSENT_KEY, LEGAL_UI, legalPath } from '@/lib/content/legal'
import type { Locale } from '@/lib/content'
import { stopPixel } from '@/lib/meta-pixel'
import MetaPixel from './MetaPixel'

export const OPEN_EVENT = 'zv:cookie-settings'
const NONE: Consent = { analytics: false, marketing: false }

/**
 * Cookie banner (AEPD guidance): Google Analytics and the Meta Pixel are not
 * loaded, and set no cookies, until the visitor agrees. Accept all and
 * Essentials only (refuses everything optional) have equal weight. A text link and the footer's "Cookie settings" open the separate
 * choice per purpose. The choice is kept for CONSENT_MONTHS.
 */
export default function CookieConsent({ locale, gaId, pixelId }: { locale: Locale; gaId: string; pixelId: string }) {
  const t = LEGAL_UI[locale].banner
  const [consent, setConsent] = useState<Consent | null>(null)
  const [view, setView] = useState<'closed' | 'intro' | 'choose'>('closed')
  const [draft, setDraft] = useState<Consent>(NONE)
  const panel = useRef<HTMLDivElement>(null)
  const stopped = useRef(false)

  useEffect(() => {
    const c = readConsent()
    setConsent(c)
    setView(c ? 'closed' : 'intro')
    if (c) clearRefused(c)

    const onOpen = () => {
      setDraft(readConsent() ?? NONE)
      setView('choose')
    }
    // Choice changed in another tab. No reload here: it could wipe a half-filled form.
    const onStorage = (e: StorageEvent) => {
      if (e.key !== CONSENT_KEY && e.key !== null) return
      const next = readConsent()
      if (!next?.analytics) disableAnalytics(gaId)
      if (!next?.marketing) stopPixel()
      if (next) clearRefused(next)
      // Once stopped, the loaded scripts stay off until the next page load.
      stopped.current = true
      setConsent(prev => ({
        analytics: !!next?.analytics && !!prev?.analytics,
        marketing: !!next?.marketing && !!prev?.marketing,
      }))
      if (next) setView('closed')
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen)
      window.removeEventListener('storage', onStorage)
    }
  }, [gaId])

  useEffect(() => {
    if (view === 'choose') panel.current?.focus()
  }, [view])

  // Keep the banner from hiding what is behind it: focused fields and form
  // errors scroll clear of it, and the end of the page stays reachable.
  useEffect(() => {
    const el = panel.current
    if (view === 'closed' || !el) return
    const root = document.documentElement
    const update = () => {
      const space = `${el.offsetHeight + 32}px`
      root.style.scrollPaddingBottom = space
      document.body.style.paddingBottom = space
    }
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => {
      observer.disconnect()
      root.style.scrollPaddingBottom = ''
      document.body.style.paddingBottom = ''
    }
  }, [view])

  function decide(next: Consent) {
    writeConsent(next)
    setView('closed')
    const analyticsWithdrawn = !!consent?.analytics && !next.analytics
    const marketingWithdrawn = !!consent?.marketing && !next.marketing
    if (analyticsWithdrawn) disableAnalytics(gaId)
    if (marketingWithdrawn) stopPixel()
    clearRefused(next)
    if (analyticsWithdrawn || marketingWithdrawn || stopped.current) {
      // Scripts already in memory can't be unloaded or restarted; reload to start clean.
      location.reload()
      return
    }
    setConsent(next)
  }

  return (
    <>
      {view !== 'closed' ? (
        <div className="zv-consent" role="dialog" aria-label={t.label} aria-live="polite">
          <div className="zv-consent-in" ref={panel} tabIndex={-1}>
            <p>
              <b>{t.title}.</b> {t.body}{' '}
              <Link href={legalPath(locale, 'cookies')}>{t.policy}</Link>
              {view === 'intro' ? (
                <>
                  {' · '}
                  <button type="button" className="zv-consent-link" onClick={() => { setDraft(NONE); setView('choose') }}>{t.choose}</button>
                </>
              ) : null}
            </p>
            {view === 'choose' ? (
              <div className="zv-consent-opts">
                <label>
                  <input type="checkbox" checked disabled />
                  <span><b>{t.necessary.name}</b> {t.necessary.body}</span>
                </label>
                {(['analytics', 'marketing'] as const).map(k => (
                  <label key={k}>
                    <input type="checkbox" name={k} checked={draft[k]} onChange={e => setDraft({ ...draft, [k]: e.target.checked })} />
                    <span><b>{t[k].name}</b> {t[k].body}</span>
                  </label>
                ))}
              </div>
            ) : null}
            <div className="zv-consent-btns">
              <button type="button" className="zv-consent-btn" onClick={() => decide({ analytics: true, marketing: true })}>{t.accept}</button>
              {view === 'choose'
                ? <button type="button" className="zv-consent-btn" onClick={() => decide(draft)}>{t.save}</button>
                : null}
              <button type="button" className="zv-consent-btn" onClick={() => decide(NONE)}>{t.essentials}</button>
            </div>
          </div>
        </div>
      ) : null}
      {consent?.analytics && gaId ? (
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
      {consent?.marketing && pixelId ? <MetaPixel pixelId={pixelId} /> : null}
    </>
  )
}

/** Stop an already-loaded Google tag from sending or setting anything. */
function disableAnalytics(gaId: string) {
  ;(window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = true
}

/** Footer link that opens the cookie choices. */
export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" className={className ?? 'zv-cookie-settings'} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  )
}
