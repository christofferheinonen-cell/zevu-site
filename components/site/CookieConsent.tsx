'use client'
import Script from 'next/script'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { clearOptional, readConsent, writeConsent, type Choice } from '@/lib/consent'
import { CONSENT_KEY, LEGAL_UI, legalPath } from '@/lib/content/legal'
import type { Locale } from '@/lib/content'
import { stopPixel } from '@/lib/meta-pixel'
import MetaPixel from './MetaPixel'

export const OPEN_EVENT = 'zv:cookie-settings'

/**
 * Cookie banner (AEPD guidance): one question for Google Analytics, Google Ads and the Meta Pixel
 * together. None of them is loaded, or sets cookies, until the visitor accepts. Accept and Decline
 * have equal weight, and no answer counts as no. The footer's "Cookie settings" opens the same
 * banner. The answer is kept for CONSENT_MONTHS.
 */
export default function CookieConsent({ locale, gaId, pixelId }: { locale: Locale; gaId: string; pixelId: string }) {
  const t = LEGAL_UI[locale].banner
  const [accepted, setAccepted] = useState(false)
  const [open, setOpen] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const focusOnOpen = useRef(false)
  const stopped = useRef(false)

  useEffect(() => {
    const c = readConsent()
    setAccepted(c === 'accepted')
    setOpen(c === null)
    // Also without an answer: cookies from an older or expired choice go until the visitor says yes again.
    if (c !== 'accepted') clearOptional()

    const onOpen = () => {
      focusOnOpen.current = true
      setOpen(true)
      panel.current?.focus()
    }
    // Choice changed in another tab. No reload here: it could wipe a half-filled form.
    const onStorage = (e: StorageEvent) => {
      if (e.key !== CONSENT_KEY && e.key !== null) return
      const next = readConsent()
      if (next !== 'accepted') {
        stopGoogle(gaId)
        stopPixel()
        blockThirdParties()
        clearOptional()
        // Once stopped, the loaded scripts stay off until the next page load.
        stopped.current = true
        setAccepted(false)
      }
      if (next) setOpen(false)
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen)
      window.removeEventListener('storage', onStorage)
    }
  }, [gaId])

  useEffect(() => {
    if (open && focusOnOpen.current) panel.current?.focus()
    focusOnOpen.current = false
  }, [open])

  // Keep the banner from hiding what is behind it: focused fields and form
  // errors scroll clear of it, and the end of the page stays reachable.
  useEffect(() => {
    const el = panel.current
    if (!open || !el) return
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
  }, [open])

  function decide(next: Choice) {
    writeConsent(next)
    setOpen(false)
    const withdrawn = accepted && next === 'declined'
    if (withdrawn) {
      stopGoogle(gaId)
      stopPixel()
      blockThirdParties()
    }
    if (next === 'declined') clearOptional()
    if (withdrawn || (stopped.current && next === 'accepted')) {
      // Scripts already in memory can't be unloaded or restarted; reload to start clean.
      location.reload()
      return
    }
    setAccepted(next === 'accepted')
  }

  return (
    <>
      {open ? (
        <div className="zv-consent" role="dialog" aria-label={t.label} aria-live="polite">
          <div className="zv-consent-in" ref={panel} tabIndex={-1}>
            <p>{t.body} <Link href={legalPath(locale, 'cookies')}>{t.policy}</Link></p>
            <div className="zv-consent-btns">
              <button type="button" className="zv-consent-btn" onClick={() => decide('accepted')}>{t.accept}</button>
              <button type="button" className="zv-consent-btn" onClick={() => decide('declined')}>{t.decline}</button>
            </div>
          </div>
        </div>
      ) : null}
      {accepted && gaId ? (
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
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'denied'
});
gtag('js', new Date());
gtag('config', '${gaId}');`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
        </>
      ) : null}
      {accepted && pixelId ? <MetaPixel pixelId={pixelId} /> : null}
    </>
  )
}

/** Consent withdrawn: deny every signal, then stop the loaded Google tag from sending or setting anything. */
function stopGoogle(gaId: string) {
  const w = window as unknown as Record<string, unknown> & { gtag?: (...args: unknown[]) => void }
  w.gtag?.('consent', 'update', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  w[`ga-disable-${gaId}`] = true
}

/**
 * Google's tag queues events for a few seconds and sends them when the page closes, also after it has
 * been told to stop. This policy drops anything still waiting. It holds until the next page load.
 */
function blockThirdParties() {
  const meta = document.createElement('meta')
  meta.httpEquiv = 'Content-Security-Policy'
  meta.content = "connect-src 'self'; img-src 'self' data: blob:"
  document.head.append(meta)
}

/** Footer link that opens the cookie banner. */
export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" className={className ?? 'zv-cookie-settings'} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  )
}
