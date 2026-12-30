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
const ALL: Consent = { analytics: true, marketing: true }

/**
 * Cookie banner, after the AEPD's cookie guide (May 2024): Accept and Decline with equal weight, and a
 * Settings link to choose by purpose, which the guide requires as soon as there is more than one.
 * Google Analytics, Google Ads and the Meta Pixel are not loaded, and set no cookies, until accepted; no
 * answer counts as no. The footer's "Cookie settings" opens the settings. Kept for CONSENT_MONTHS.
 *
 * Google Ads measures through Analytics, so with advertising alone only the Meta Pixel loads.
 */
export default function CookieConsent({ locale, gaId, pixelId }: { locale: Locale; gaId: string; pixelId: string }) {
  const t = LEGAL_UI[locale].banner
  const [consent, setConsent] = useState<Consent>(NONE)
  const [view, setView] = useState<'closed' | 'ask' | 'settings'>('closed')
  const [draft, setDraft] = useState<Consent>(NONE)
  const panel = useRef<HTMLDivElement>(null)
  const stopped = useRef(false)

  useEffect(() => {
    const c = readConsent()
    if (c?.analytics && !c.marketing) limitTo(ANALYTICS_HOSTS)
    setConsent(c ?? NONE)
    setView(c ? 'closed' : 'ask')
    // Also without an answer: cookies from an older or expired choice go until the visitor says yes again.
    clearRefused(c ?? NONE)

    const onOpen = () => {
      setDraft(readConsent() ?? NONE)
      setView('settings')
      panel.current?.focus()
    }
    // Choice changed in another tab. No reload here: it could wipe a half-filled form.
    const onStorage = (e: StorageEvent) => {
      if (e.key !== CONSENT_KEY && e.key !== null) return
      const next = readConsent()
      if (!next?.analytics || !next.marketing) {
        // Something was withdrawn, or never accepted: this page stops everything until its next load.
        limitTo('')
        stopGoogle(gaId, NONE)
        stopPixel()
        clearRefused(next ?? NONE)
        stopped.current = true
        setConsent(NONE)
      }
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
    if (view === 'settings') panel.current?.focus()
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
    const withdrawn = (consent.analytics && !next.analytics) || (consent.marketing && !next.marketing)
    if (withdrawn) {
      limitTo('') // first: the calls below make the scripts send pings of their own
      stopGoogle(gaId, next)
      stopPixel()
    }
    clearRefused(next)
    const added = (next.analytics && !consent.analytics) || (next.marketing && !consent.marketing)
    if (withdrawn || (added && (stopped.current || consent.analytics))) {
      // Scripts already in memory can't be unloaded or restarted, nor limits lifted; reload to start clean.
      location.reload()
      return
    }
    if (next.analytics && !next.marketing) limitTo(ANALYTICS_HOSTS)
    setConsent(next)
  }

  return (
    <>
      {view !== 'closed' ? (
        <div className="zv-consent" role="dialog" aria-label={t.label} aria-live="polite">
          <div className={`zv-consent-in${view === 'settings' ? ' is-settings' : ''}`} ref={panel} tabIndex={-1}>
            <p>
              {t.body} <Link href={legalPath(locale, 'cookies')}>{t.policy}</Link>
              {view === 'ask' ? <> · <button type="button" className="zv-consent-link" onClick={() => { setDraft(NONE); setView('settings') }}>{t.settings}</button></> : null}
            </p>
            {view === 'settings' ? (
              <div className="zv-consent-opts">
                {(['analytics', 'marketing'] as const).map(k => (
                  <label key={k}>
                    <input type="checkbox" name={k} checked={draft[k]} onChange={e => setDraft({ ...draft, [k]: e.target.checked })} />
                    <span><b>{t[k].name}</b> {t[k].body}</span>
                  </label>
                ))}
              </div>
            ) : null}
            <div className="zv-consent-btns">
              <button type="button" className="zv-consent-btn" onClick={() => decide(ALL)}>{t.accept}</button>
              {view === 'settings' ? <button type="button" className="zv-consent-btn" onClick={() => decide(draft)}>{t.save}</button> : null}
              <button type="button" className="zv-consent-btn" onClick={() => decide(NONE)}>{t.decline}</button>
            </div>
          </div>
        </div>
      ) : null}
      {consent.analytics && gaId ? (
        <>
          {/* Consent signals first: Google Ads imports conversions from Analytics and needs them in the EEA.
              ad_personalization stays denied, as we measure ads but do no remarketing. */}
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
gtag('set', 'ads_data_redaction', true);
gtag('consent', 'update', {
  analytics_storage: 'granted',
  ad_storage: '${consent.marketing ? 'granted' : 'denied'}',
  ad_user_data: '${consent.marketing ? 'granted' : 'denied'}',
  ad_personalization: 'denied'
});
gtag('js', new Date());
gtag('config', '${gaId}');`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        </>
      ) : null}
      {consent.marketing && pixelId ? <MetaPixel pixelId={pixelId} /> : null}
    </>
  )
}

/** The choice as Google's consent signals. We do no remarketing, so ad_personalization is always denied. */
function sendSignals(c: Consent) {
  ;(window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('consent', 'update', {
    analytics_storage: c.analytics ? 'granted' : 'denied',
    ad_storage: c.marketing ? 'granted' : 'denied',
    ad_user_data: c.marketing ? 'granted' : 'denied',
    ad_personalization: 'denied',
  })
}

/** Something was withdrawn: update the signals, then stop the loaded Google tag from sending or setting anything. */
function stopGoogle(gaId: string, next: Consent) {
  sendSignals(next)
  ;(window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = true
}

/** Where Google Analytics itself sends its data. */
const ANALYTICS_HOSTS = 'https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com'

/**
 * Let the page send data only to this site and `hosts`, until its next load. The signals alone are not enough:
 * - Google's tag queues events for a few seconds and sends them when the page closes, also after it was told to stop.
 * - With statistics alone it still pings Google Ads, with the ad click in the address, only without cookies.
 */
function limitTo(hosts: string) {
  const meta = document.createElement('meta')
  meta.httpEquiv = 'Content-Security-Policy'
  meta.content = `connect-src 'self' ${hosts}; img-src 'self' data: blob: ${hosts}`
  document.head.append(meta)
}

/** Footer link that opens the cookie settings. */
export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" className={className ?? 'zv-cookie-settings'} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  )
}
