import CookieConsent from '@/components/site/CookieConsent'
import Link from 'next/link'
import { fraunces, interTight } from '@/lib/fonts'
import { logoFont } from '@/lib/fonts-logo'
import { getContent, type Locale } from '@/lib/content'
import { PREVIEW } from '@/lib/content/preview'
import { CONTACT_EMAIL, GA_MEASUREMENT_ID, META_PIXEL_ID, PHONE_DISPLAY } from '@/lib/seo'
import { LEGAL_UI, legalPath } from '@/lib/content/legal'
import { CookieSettingsButton } from '@/components/site/CookieConsent'
import { WhatsAppButton, WhatsAppLink } from '@/components/site/WhatsApp'
import SiteNav from '@/components/site/SiteNav'
import PhoneExample from './PhoneExample'
import PreviewForm from './PreviewForm'
import '@/app/site.css'

/**
 * Standalone landing page for the free 24-hour preview offer, where the ads lead. On desktop the
 * header deliberately shows only the logo and language, so the form and
 * WhatsApp stay the main things to do. Phones and tablets get the site menu.
 */
export default function DemoView({ locale }: { locale: Locale }) {
  const c = getContent(locale)
  const d = PREVIEW[locale]
  const l = LEGAL_UI[locale].footer
  return (
    <div className={`zv zv-demopage ${fraunces.variable} ${interTight.variable} ${logoFont.variable}`} lang={c.htmlLang}>
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(c.htmlLang)};` }} />
      <SiteNav locale={locale} />

      <main id="main" className="zv-demo">
        <div className="zv-wrap zv-demo-grid">
          <div>
            <span className="zv-eyebrow">{d.eyebrow}</span>
            <h1 className="zv-h2 zv-demo-h1">{d.title[0]} <span>{d.title[1]}</span></h1>
            <p className="zv-demo-lede">{d.lede}</p>
            <div className="zv-pv-hero">
              <PhoneExample k={d.examples.hero} c={c} locale={locale} />
              <div>
                <ul className="zv-demo-points">
                  {d.points.map(p => <li key={p}>{p}</li>)}
                </ul>
                <p className="zv-pv-place">{d.place}</p>
              </div>
              <p className="zv-pv-label">{d.examples.label}</p>
            </div>
          </div>
          <div className="zv-demo-formcol">
            <div>
              <div className="zv-demo-wa">
                <p><b>{d.whatsapp.title}</b> {d.whatsapp.sub}</p>
                <WhatsAppButton label={d.whatsapp.cta} message={d.whatsapp.message} />
              </div>
              <PreviewForm f={d.form} locale={locale} types={c.contact.types} />
            </div>
          </div>
          <section className="zv-pv-more" aria-labelledby="examples-h">
            <div className="zv-pv-more-head">
              <h2 id="examples-h" className="zv-h3">{d.examples.title}</h2>
              <p className="zv-pv-label">{d.examples.label}</p>
            </div>
            <div className="zv-pv-row">
              {d.examples.more.map(k => {
                const x = c.concepts.find(y => y.key === k)!
                return (
                  <figure key={k}>
                    <PhoneExample k={k} c={c} locale={locale} lazy />
                    <figcaption><b>{x.name}</b> {x.kind}</figcaption>
                  </figure>
                )
              })}
            </div>
          </section>
          <div className="zv-demo-more">
            <h2 className="zv-demo-steps-h">{d.stepsTitle}</h2>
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
