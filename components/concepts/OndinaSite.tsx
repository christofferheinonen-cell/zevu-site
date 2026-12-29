import type { Locale } from '@/lib/content'
import { ONDINA } from '@/lib/content/concepts/ondina'
import type { WorkPhoto } from '@/lib/content/work'
import Photo from '@/components/site/work/Photo'
import ConceptShell, { ConceptHeader } from './ConceptShell'
import BedPlan from './BedPlan'
import BeachMenu from './BeachMenu'

const SEA: Omit<WorkPhoto, 'alt'> = { file: 'ondina-sea', widths: [900, 1495], width: 1495, height: 2000, pos: '50% 84%', posPhone: '38% 50%' }
const TERRACE: Omit<WorkPhoto, 'alt'> = { file: 'ondina-terrace', widths: [800, 1600], width: 1600, height: 2000, pos: '50% 70%', saturate: 0.88 }

export default function OndinaSite({ locale }: { locale: Locale }) {
  const t = ONDINA[locale]
  return (
    <ConceptShell locale={locale} slug="ondina" name="Ondina">
      <ConceptHeader locale={locale} slug="ondina" name="Ondina" cta={['#beds', t.nav.reserve]} links={[['#beds', t.nav.beds], ['#menu', t.nav.menu], ['#day', t.nav.day], ['#find', t.nav.find]]} />
      <main id="main">
        <section className="on-hero">
          <Photo p={{ ...SEA, alt: t.hero.alt }} sizes="(max-width: 760px) 230vw, 100vw" eager />
          <h1 className="cs-serif" lang="es">Ondina</h1>
          <div className="on-hero-copy">
            <p className="cs-serif">{t.hero.line}</p>
            <div>
              <p>{t.hero.body}</p>
              <p className="on-hero-links"><a href="#beds" className="on-btn">{t.hero.cta}</a> <a href="#menu" className="on-link">{t.hero.menu}</a></p>
            </div>
          </div>
        </section>
        <section id="beds" className="cs-pad on-beds">
          <div className="on-beds-head"><h2 className="cs-serif cs-h2">{t.beds.title}</h2><p>{t.beds.body}</p></div>
          <BedPlan locale={locale} />
        </section>
        <section id="menu" className="cs-pad on-food"><BeachMenu locale={locale} /></section>
        <section id="day" className="on-day">
          <div className="on-day-photo"><Photo p={{ ...TERRACE, alt: t.day.alt }} sizes="(max-width: 760px) 100vw, 50vw" /></div>
          <div className="on-day-copy">
            <h2 className="cs-serif cs-h2">{t.day.title}</h2>
            <ol>{t.day.items.map(([a, b]) => <li key={a}><span className="cs-serif">{a}</span><span>{b}</span></li>)}</ol>
            <p className="on-long"><b>{t.day.groupTitle}</b> {t.day.group}</p>
          </div>
        </section>
      </main>
      <footer id="find" className="on-foot">
        <div className="cs-pad on-find">
          <h2 className="cs-serif cs-h2">{t.find.title}</h2>
          <dl>{t.find.rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </div>
        <div className="on-sink cs-serif" aria-hidden="true">Ondina</div>
      </footer>
    </ConceptShell>
  )
}
