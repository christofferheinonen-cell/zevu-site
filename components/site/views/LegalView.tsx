import { LEGAL_UI, LEGAL_UPDATED, type LegalPage } from '@/lib/content/legal'
import type { Locale } from '@/lib/content'
import { formatDate } from './BlogIndexView'
import { LEGAL_CONTENT } from '@/components/site/legal'

/** Layout for the legal notice, privacy policy and cookie policy. */
export default function LegalView({ locale, page }: { locale: Locale; page: LegalPage }) {
  const t = LEGAL_UI[locale]
  const p = t.pages[page]
  const Body = LEGAL_CONTENT[locale][page]
  return (
    <article>
      <header className="zv-ahero">
        <div className="zv-wrap">
          <span className="zv-eyebrow">{t.eyebrow}</span>
          <h1 className="zv-display">{p.title}</h1>
          <p className="zv-ahero-lede">{p.lede}</p>
          <div className="zv-meta">
            <span>{t.updated} <time dateTime={LEGAL_UPDATED}>{formatDate(locale, `${LEGAL_UPDATED}T12:00:00Z`)}</time></span>
          </div>
        </div>
      </header>
      <div className="zv-wrap zv-legal">
        <div className="zv-prose">
          <Body />
        </div>
      </div>
    </article>
  )
}
