import type { Locale } from '@/lib/content'
import { RAIZ } from '@/lib/content/concepts/raiz'
import type { WorkPhoto } from '@/lib/content/work'
import Photo from '@/components/site/work/Photo'
import ConceptShell, { ConceptHeader } from './ConceptShell'
import Cellar from './Cellar'
import TableForm from './TableForm'

const ROOM: Omit<WorkPhoto, 'alt'> = { file: 'raiz-room', widths: [800, 1333], width: 1333, height: 2000, pos: '70% 45%' }

export default function RaizSite({ locale }: { locale: Locale }) {
  const t = RAIZ[locale]
  return (
    <ConceptShell locale={locale} slug="raiz" name="Raíz">
      <ConceptHeader locale={locale} slug="raiz" name="Raíz" cta={['#table', t.nav.reserve]} links={[['#pick', t.nav.pick], ['#list', t.nav.list], ['#room', t.nav.room], ['#table', t.nav.table]]} />
      <main id="main">
        <Cellar locale={locale} />
        <section id="room" className="rz-room">
          <div className="rz-room-photo"><Photo p={{ ...ROOM, alt: t.room.alt }} sizes="(max-width: 760px) 100vw, 50vw" /></div>
          <div className="rz-room-copy">
            <h2 className="cs-serif cs-h2">{t.room.title}</h2>
            <p>{t.room.body}</p>
            <h3 className="cs-italic">{t.room.food}</h3>
            <ul>{t.room.plates.map(([a, b]) => <li key={a}><span>{a}</span><span>{b}</span></li>)}</ul>
          </div>
        </section>
      </main>
      <footer id="table" className="cs-pad rz-foot">
        <div>
          <h2 className="cs-serif cs-h2">{t.table.title}</h2>
          <dl>{t.room.hours.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </div>
        <TableForm locale={locale} />
      </footer>
    </ConceptShell>
  )
}
