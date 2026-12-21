import Script from 'next/script'
import Link from 'next/link'
import { fraunces, interTight } from '@/lib/fonts'
import { getContent, pathFor, type Locale } from '@/lib/content'
import { DEMO, demoPath } from '@/lib/content/demo'
import { CONTACT_EMAIL, GA_MEASUREMENT_ID } from '@/lib/seo'
import DemoForm from './DemoForm'
import '@/app/site.css'

/**
 * Standalone landing page for the free 24-hour demo offer. Deliberately has
 * no site navigation, so the only thing to do here is fill in the form.
 */
export default function DemoView({ locale }: { locale: Locale }) {
  const c = getContent(locale)
  const d = DEMO[locale]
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
            <DemoForm f={d.form} types={c.contact.types} />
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
        <span>© {new Date().getFullYear()} Zevu</span>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </footer>

      {GA_MEASUREMENT_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
          </Script>
        </>
      ) : null}
    </div>
  )
}
