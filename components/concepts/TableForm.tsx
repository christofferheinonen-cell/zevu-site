'use client'
import { useState } from 'react'
import type { Locale } from '@/lib/content'
import { RAIZ } from '@/lib/content/concepts/raiz'

const TIMES = ['18.30', '20.00', '21.30', '23.00']

export default function TableForm({ locale }: { locale: Locale }) {
  const t = RAIZ[locale].table
  const [day, setDay] = useState(2)
  const [n, setN] = useState(2)
  const [time, setTime] = useState(TIMES[1])
  const [done, setDone] = useState(false)
  const name = t.days[day][1]
  const chips = <T,>(id: string, label: string, options: [T, string, string?][], value: T, set: (v: T) => void) => (
    <fieldset><legend>{label}</legend>
      {options.map(([v, text, long]) => <label key={text}><input type="radio" name={id} checked={value === v} onChange={() => set(v)} aria-label={long} /><span>{text}</span></label>)}
    </fieldset>
  )
  if (done) return (
    <div className="rz-form" role="status">
      <p className="cs-serif rz-held">{t.done(n, name, time)}</p>
      <p>{t.doneNote}</p>
      <button type="button" className="rz-line" onClick={() => setDone(false)}>{t.again}</button>
    </div>
  )
  return (
    <div className="rz-form">
      {chips('rz-day', t.day, t.days.map(([s, l], i) => [i, s, l]), day, setDay)}
      {chips('rz-n', t.people, [1, 2, 3, 4, 5, 6].map(x => [x, String(x)]), n, setN)}
      {chips('rz-time', t.time, TIMES.map(x => [x, x]), time, setTime)}
      <button type="button" className="rz-btn" onClick={() => setDone(true)}>{t.cta(n, name, time)}</button>
      <p className="rz-note">{t.more}</p>
    </div>
  )
}
