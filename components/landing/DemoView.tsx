import CookieConsent from '@/components/site/CookieConsent'
import Link from 'next/link'
import { fraunces, interTight } from '@/lib/fonts'
import { getContent, pathFor, type Locale } from '@/lib/content'
import { DEMO, demoPath } from '@/lib/content/demo'
import { CONTACT_EMAIL, GA_MEASUREMENT_ID, META_PIXEL_ID, PHONE_DISPLAY } from '@/lib/seo'
import { LEGAL_UI, legalPath } from '@/lib/content/legal'
import { CookieSettingsButton } from '@/components/site/CookieConsent'
import { WhatsAppButton, WhatsAppLink } from '@/components/site/WhatsApp'
import DemoForm from './DemoForm'
import '@/app/site.css'

/**
 * Standalone landing page for the free 24-hour demo offer. Deliberately has
 * no site navigation, so the only things to do here are fill in the form or
 * write on WhatsApp.
 */
export default function DemoView({ locale }: { locale: Locale }) {
  const c = getContent(locale)
  const d = DEMO[locale]
  const l = LEGAL_UI[locale].footer
  return (
    <div className={`zv ${fraunces.variable} ${interTight.variable}`} lang={c.htmlLang}>
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(c.htmlLang)};` }} />
      <header className="zv-wrap zv-demo-top">
        <Link href={pathFor(locale, 'home')} className="zv-logo" aria-label={d.home}>
          zevu<i>.</i>
        </Link>
        <nav className="zv-lang" aria-label={d.langLabel}>
          {locale === 'en' ? (
            <><span aria-current="true">EN</span><Link href={demoPath('es')} hrefLang="es" lang="es">ES</Link></>
          ) : (
            <><Link href={demoPath('en')} hrefLang="en" lang="en">EN</Link><span aria-current="true">ES</span></>
          )}
        </nav>
      </header>

      <main id="main" className="zv-demo">
        <div className="zv-wrap zv-demo-grid">
          <div>
            <span className="zv-eyebrow">{d.eyebrow}</span>
            <h1 className="zv-h2 zv-demo-h1">{d.title[0]} <em>{d.title[1]}</em></h1>
            <p className="zv-demo-lede">{d.lede}</p>
            <ul className="zv-demo-points">
              {d.points.map(p => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <div className="zv-demo-formcol">
            <div>
              <div className="zv-demo-wa">
                <p><b>{d.whatsapp.title}</b> {d.whatsapp.sub}</p>
                <WhatsAppButton label={d.whatsapp.cta} message={d.whatsapp.message} />
              </div>
              <DemoForm f={d.form} locale={locale} types={c.contact.types} />
            </div>
          </div>
          <div className="zv-demo-more">
            <h2 className="zv-label zv-demo-steps-h">{d.stepsTitle}</h2>
            <ol className="zv-demo-steps">
              {d.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="zv-demo-n">0{i + 1}</span>
                  <div><b>{s.title}</b><p>{s.body}</p></div>
                </li>
              ))}
            </ol>

            <div className="zv-demo-deal">
              <b>{d.guaranteeTitle}</b>
              <p>{d.guarantee} {d.from.replace('{price}', `${c.menu.items[0].price} ${c.menu.vat}`)}</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="zv-wrap zv-demo-foot">
        <span>© {new Date().getFullYear()} Zevu — Chris Group TMI</span>
        <span className="zv-demo-foot-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <WhatsAppLink>WhatsApp {PHONE_DISPLAY}</WhatsAppLink>
        </span>
        <nav className="zv-demo-foot-links" aria-label={l.title}>
          <Link href={legalPath(locale, 'legal-notice')}>{l.notice}</Link>
          <Link href={legalPath(locale, 'privacy')}>{l.privacy}</Link>
          <Link href={legalPath(locale, 'cookies')}>{l.cookies}</Link>
          <CookieSettingsButton label={l.settings} />
        </nav>
      </footer>
      {GA_MEASUREMENT_ID || META_PIXEL_ID ? <CookieConsent locale={locale} gaId={GA_MEASUREMENT_ID} pixelId={META_PIXEL_ID} /> : null}
    </div>
  )
}
