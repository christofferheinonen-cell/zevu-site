import Link from 'next/link'
import { bodoni, bodoniItalic } from '@/lib/fonts-bodoni'
import { interTightWork } from '@/lib/fonts-work'
import { getContent, type Locale } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { casePath } from '@/lib/content/work'
import { CONCEPT_BAR, sitePath, type ConceptSite } from '@/lib/content/concepts/shared'
import '@/app/concepts.css'

/** The concept site's own header, without anything of Zevu's: these pages should feel like the venue's website. */
export function ConceptHeader({ locale, slug, name, links, cta }: { locale: Locale; slug: ConceptSite; name: string; links: [string, string][]; cta: [string, string] }) {
  return (
    <header className="cs-head">
      <a href="#top" className="cs-logo">{name}</a>
      <nav aria-label={name}>{links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
      <div className="cs-head-end">
        {/* Plain links: a full page load also updates the language of the document. */}
        <span className="cs-lang">
          {locale === 'en'
            ? <><span aria-current="true">EN</span> <a href={sitePath('es', slug)} hrefLang="es" lang="es">ES</a></>
            : <><a href={sitePath('en', slug)} hrefLang="en" lang="en">EN</a> <span aria-current="true">ES</span></>}
        </span>
        <a href={cta[0]} className="cs-cta">{cta[1]}</a>
      </div>
    </header>
  )
}

export default function ConceptShell({ locale, slug, name, children }: { locale: Locale; slug: ConceptSite; name: string; children: React.ReactNode }) {
  const t = CONCEPT_BAR[locale]
  const lang = getContent(locale).htmlLang
  return (
    <div id="top" className={`cs cs--${slug} ${bodoni.variable} ${bodoniItalic.variable} ${interTightWork.variable}`} lang={lang}>
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(lang)};` }} />
      <a href="#main" className="cs-skip">{t.skip}</a>
      {children}
      <aside className="cs-bar">
        <p>{t.note(name)}</p>
        <p><Link href={casePath(locale, slug)}>{t.back}</Link> <Link href={demoPath(locale)} className="cs-bar-cta">{t.cta}</Link></p>
      </aside>
    </div>
  )
}
