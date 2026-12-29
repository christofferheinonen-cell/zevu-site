'use client'
import { useMemo, useState } from 'react'
import type { Locale } from '@/lib/content'
import { BOTTLES, RAIZ } from '@/lib/content/concepts/raiz'
import { BottleArt, Ground } from './BottleArt'

const closest = (s: number[]) =>
  BOTTLES.reduce((best, b, i) => {
    const d = b.scores.reduce((sum, v, k) => sum + (v - s[k]) ** 2, 0)
    return d < best.d ? { i, d } : best
  }, { i: 0, d: Infinity })

export default function Cellar({ locale }: { locale: Locale }) {
  const t = RAIZ[locale]
  const p = t.pick
  const [set, setSet] = useState<number[]>([...BOTTLES[0].scores])
  const [sort, setSort] = useState(0)
  const { i, d } = closest(set)
  const b = BOTTLES[i]
  const sorted = useMemo(() => BOTTLES.map((x, k) => ({ x, k })).sort((a, z) => z.x.scores[sort] - a.x.scores[sort]), [sort])
  const surprise = () => setSet([...BOTTLES[(i + 1 + Math.floor(Math.random() * (BOTTLES.length - 1))) % BOTTLES.length].scores])

  return (
    <>
      <section id="pick" className="rz-pick">
        <h1 className="cs-serif" lang="es">Raíz</h1>
        <div className="rz-ask">
          <h2 className="cs-serif">{p.title}</h2>
          <p>{p.body}</p>
          <div className="rz-dials">
            {p.dials.map((dial, k) => (
              <fieldset key={dial.name}>
                <legend className="cs-serif">{dial.name}</legend>
                <span className="rz-end" aria-hidden="true">{dial.low}</span>
                <span className="rz-steps">
                  {[1, 2, 3, 4, 5].map(v => (
                    <label key={v} data-on={v <= set[k]}>
                      <input type="radio" name={`rz-${k}`} checked={set[k] === v} onChange={() => setSet(set.map((o, q) => (q === k ? v : o)))} aria-label={`${v} ${p.outOf}`} />
                    </label>
                  ))}
                </span>
                <span className="rz-end" aria-hidden="true">{dial.high}</span>
              </fieldset>
            ))}
          </div>
          <button type="button" className="rz-line" onClick={surprise}>{p.surprise}</button>
        </div>
        <div className="rz-stand"><BottleArt key={i} b={b} /></div>
        <div className="rz-found" aria-live="polite">
          <p className="rz-kicker">{d === 0 ? p.exact : p.match}</p>
          <p className="cs-serif rz-name">{b.grape}</p>
          <p>{b.note[locale]}</p>
          <p className="rz-price"><span>{b.by} {p.glass}</span> <span>{b.bottle} {p.bottle}</span></p>
        </div>
        <div className="rz-earth">
          <Ground soil={b.soil} />
          <p><span className="rz-tag">{b.region}. {p.grown} {p.soils[b.soil]}.</span></p>
        </div>
      </section>

      <section id="list" className="cs-pad rz-list">
        <div className="rz-list-head">
          <div><h2 className="cs-serif cs-h2">{t.list.title}</h2><p>{t.list.body}</p></div>
          <fieldset><legend>{t.list.sort}</legend>
            {p.dials.map((x, k) => <label key={x.name}><input type="radio" name="rz-sort" checked={sort === k} onChange={() => setSort(k)} /><span>{x.name}</span></label>)}
          </fieldset>
        </div>
        <ul>
          {sorted.map(({ x, k }) => (
            <li key={x.grape} data-on={k === i}>
              <a href="#pick" onClick={() => setSet([...x.scores])} title={t.list.show}>
                <span className="cs-serif">{x.grape}</span>
                <span className="rz-region">{x.region}</span>
                {x.scores.map((v, q) => (
                  <span key={q} className="rz-score" data-sort={q === sort}>
                    <small>{p.dials[q].name}</small><span className="cs-sr">{v} {p.outOf}</span>
                    <i aria-hidden="true">{[0, 1, 2, 3, 4].map(e => <b key={e} className={e < v ? 'on' : undefined} />)}</i>
                  </span>
                ))}
                <span className="rz-cost">{x.by}<small> / {x.bottle}</small></span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
