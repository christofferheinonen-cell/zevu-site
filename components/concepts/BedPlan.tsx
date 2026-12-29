'use client'
import { useState } from 'react'
import type { Locale } from '@/lib/content'
import { ONDINA, ROWS, TAKEN } from '@/lib/content/concepts/ondina'

const MAX = 3
const SIDES = Array.from({ length: 8 }, (_, i) => {
  const a = (Math.PI / 4) * i + Math.PI / 8
  return [50 + 46 * Math.cos(a), 50 + 46 * Math.sin(a)].map(n => n.toFixed(1))
})

/** An umbrella from above: open when it is free, folded when it is taken. */
function Umbrella({ folded }: { folded: boolean }) {
  return folded ? (
    <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14c7 14 9 24 9 38 0 13-3 24-9 34-6-10-9-21-9-34 0-14 2-24 9-38Z" /></svg>
  ) : (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={SIDES.map(p => p.join(',')).join(' ')} />
      {SIDES.map(([x, y], i) => <line key={i} x1="50" y1="50" x2={x} y2={y} />)}
      <circle cx="50" cy="50" r="4" />
    </svg>
  )
}

export default function BedPlan({ locale }: { locale: Locale }) {
  const t = ONDINA[locale].beds
  const [day, setDay] = useState(1)
  const [late, setLate] = useState(false)
  const [picked, setPicked] = useState<string[]>(['A3'])
  const [done, setDone] = useState(false)
  const [full, setFull] = useState(false)
  const taken = TAKEN[day]
  const price = (id: string) => { const r = ROWS.find(x => x.id === id[0])!; return late ? r.late : r.day }
  const ids = [...picked].sort()

  const changeDay = (d: number) => { setDay(d); setPicked(p => p.filter(x => !TAKEN[d].includes(x))); setFull(false) }
  const toggle = (id: string) => {
    if (picked.includes(id)) { setPicked(picked.filter(x => x !== id)); setFull(false) }
    else if (picked.length >= MAX) setFull(true)
    else setPicked([...picked, id])
  }

  return (
    <div className="on-plan">
      <div className="on-beach">
        <div className="on-sea"><span>{t.sea}</span></div>
        <div className="on-rows">
          {ROWS.map((r, ri) => (
            <div key={r.id} className="on-row" role="group" aria-label={t.row[ri]}>
              <span className="on-row-name" aria-hidden="true">{r.id}</span>
              {Array.from({ length: r.beds }, (_, i) => {
                const id = `${r.id}${i + 1}`
                const isTaken = taken.includes(id)
                const mine = picked.includes(id)
                return (
                  <button key={id} type="button" className="on-spot" disabled={isTaken || done} data-state={isTaken ? 'taken' : mine ? 'mine' : 'free'}
                    aria-pressed={mine} aria-label={`${t.umbrella} ${id}, ${isTaken ? t.taken.toLowerCase() : price(id)}`} onClick={() => toggle(id)}>
                    <i /><i />
                    <Umbrella folded={isTaken} />
                  </button>
                )
              })}
            </div>
          ))}
        </div>
        <div className="on-boards"><span>{t.bar}</span></div>
      </div>

      <div className="on-ticket">
        {done ? (
          <div role="status">
            <p className="cs-serif on-done">{t.done(ids.join(', '), t.days[day][1])}</p>
            <p className="on-small">{t.doneNote}</p>
            <button type="button" className="on-btn on-btn--line" onClick={() => { setDone(false); setPicked([]) }}>{t.again}</button>
          </div>
        ) : (
          <>
            <fieldset><legend>{t.day}</legend>
              <div className="on-seg">{t.days.map(([s, l], i) => <label key={s}><input type="radio" name="on-day" checked={day === i} onChange={() => changeDay(i)} aria-label={l} /><span>{s}</span></label>)}</div>
            </fieldset>
            <fieldset><legend>{t.time}</legend>
              <div className="on-seg">{[t.full, t.late].map((l, i) => <label key={l}><input type="radio" name="on-time" checked={late === !!i} onChange={() => setLate(!!i)} /><span>{l}</span></label>)}</div>
            </fieldset>
            <ul className="on-key" aria-hidden="true">
              <li data-state="free"><Umbrella folded={false} />{t.free}</li><li data-state="taken"><Umbrella folded />{t.taken}</li><li data-state="mine"><Umbrella folded={false} />{t.yours}</li>
            </ul>
            <div className="on-sum" aria-live="polite">
              {ids.length ? ids.map(id => (
                <p key={id}><span>{id}, {t.row[ROWS.findIndex(r => r.id === id[0])].toLowerCase()}, {t.two}</span><span>{price(id)}</span></p>
              )) : <p>{t.empty}</p>}
              {ids.length > 1 ? <p className="on-total"><span>{t.total}</span><span>{ids.reduce((s, id) => s + price(id), 0)}</span></p> : null}
              {full ? <p className="on-small">{t.limit}</p> : null}
            </div>
            <button type="button" className="on-btn" disabled={!ids.length} onClick={() => setDone(true)}>{t.reserve(ids.join(', '))}</button>
          </>
        )}
      </div>
    </div>
  )
}
