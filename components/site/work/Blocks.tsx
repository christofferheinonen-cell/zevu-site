import Link from 'next/link'
import type { Locale } from '@/lib/content'
import { sitePath } from '@/lib/content/concepts/shared'
import type { CaseStudy, WorkBlock } from '@/lib/content/work'
import Photo from './Photo'

type Of<T extends WorkBlock['type']> = Extract<WorkBlock, { type: T }>

function Copy({ b, end = false }: { b: { title: string; body: string }; end?: boolean }) {
  return (
    <div className={end ? 'zw-half zw-half--end' : 'zw-half'}>
      <h2 className="zw-bodoni zw-h2">{b.title}</h2>
      <p className="zw-text">{b.body}</p>
    </div>
  )
}

function Lockup({ b }: { b: Of<'lockup'> }) {
  return (
    <section className="zw-two zw-deep">
      <Copy b={b} end />
      <div className="zw-lockup zw-bodoni" aria-hidden="true">
        {b.rows.map(r => (
          <div key={r.letters} style={{ marginTop: `${r.y}em`, transform: `translateX(${r.x}em)` }}>
            {[...r.letters].map((l, i) => <span key={i} style={r.kern[i] ? { marginRight: `${r.kern[i]}em` } : undefined}>{l}</span>)}
          </div>
        ))}
      </div>
    </section>
  )
}

function Label({ b, name }: { b: Of<'label'>; name: string }) {
  return (
    <section className="zw-two zw-mid">
      <Copy b={b} />
      <div className="zw-half zw-half--card">
        <div className="zw-card zw-label">
          <p className="zw-bodoni zw-label-name">{name}</p>
          <p className="zw-bodoni zw-label-line" lang="en">{b.line[0]}<em>{b.line[1]}</em>{b.line[2]}</p>
          <div>
            {b.details.map(([l, r]) => <p key={l} className="zw-label-row"><span>{l}</span><span>{r}</span></p>)}
          </div>
        </div>
      </div>
    </section>
  )
}

function Menu({ b, name }: { b: Of<'menu'>; name: string }) {
  return (
    <section className="zw-two zw-mid">
      <Copy b={b} />
      <div className="zw-half zw-half--card">
        <div className="zw-card" lang={b.first}>
          <p className="zw-bodoni zw-card-name">{name}</p>
          {b.groups.map(g => (
            <div key={g.title} className="zw-group">
              <h3 className="zw-bodoni">{g.title}</h3>
              <ul>
                {g.dishes.map(d => (
                  <li key={d.name}><span>{d.name} <small lang={b.second}>{d.second}</small></span> <span>{d.price}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* The roles keep this a table for screen readers on phones, where CSS stacks the cells. */
function Scores({ b }: { b: Of<'scores'> }) {
  return (
    <section className="zw-pad zw-deep">
      <h2 className="zw-bodoni zw-h2">{b.title}</h2>
      <p className="zw-text">{b.body}</p>
      <table className="zw-table" role="table">
        <thead role="rowgroup">
          <tr role="row">{b.columns.map(x => <th key={x} role="columnheader" scope="col">{x}</th>)}</tr>
        </thead>
        <tbody role="rowgroup">
          {b.wines.map(w => (
            <tr key={w.name} role="row">
              <th role="rowheader" scope="row" lang="es">{w.name}</th>
              <td role="cell">{w.region}</td>
              {w.scores.map((n, i) => (
                <td key={i} role="cell">
                  <span className="zw-score-name" aria-hidden="true">{b.columns[i + 2]}</span>
                  <span className="zv-sr">{n} {b.outOf}</span>
                  <span className="zw-dots" aria-hidden="true">{[0, 1, 2, 3, 4].map(d => <i key={d} className={d < n ? 'on' : undefined} />)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function Website({ b, href }: { b: Of<'website'>; href: string }) {
  return (
    <section className="zw-pad zw-site">
      <div className="zw-site-head">
        <h2 className="zw-bodoni zw-h2">{b.title}</h2>
        <div>
          <p className="zw-text">{b.body}</p>
          <Link href={href} className="zw-btn zw-btn--own">{b.cta}</Link>
        </div>
      </div>
      <Link href={href} className="zw-shot zw-shot--desktop" tabIndex={-1}><Photo p={b.desktop} sizes="(max-width: 1440px) 92vw, 1312px" /></Link>
      <div className="zw-site-more">
        <div className="zw-shot zw-shot--phone"><Photo p={b.phone} sizes="(max-width: 760px) 70vw, 340px" /></div>
        <div>
          <div className="zw-shot" style={{ aspectRatio: `${b.detail.width} / ${b.detail.height}` }}><Photo p={b.detail} sizes="(max-width: 760px) 92vw, 860px" /></div>
          <h3 className="zw-bodoni">{b.detailTitle}</h3>
          <p className="zw-text">{b.detailBody}</p>
        </div>
      </div>
    </section>
  )
}

export default function Block({ b, study, locale }: { b: WorkBlock; study: CaseStudy; locale: Locale }) {
  switch (b.type) {
    case 'lockup': return <Lockup b={b} />
    case 'label': return <Label b={b} name={study.name} />
    case 'menu': return <Menu b={b} name={study.name} />
    case 'scores': return <Scores b={b} />
    case 'website': return <Website b={b} href={sitePath(locale, study.slug)} />
    case 'photo': return <div className="zw-photo"><Photo p={b.photo} sizes="100vw" /></div>
  }
}
