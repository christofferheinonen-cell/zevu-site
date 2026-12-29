'use client'
import { useState } from 'react'
import type { Locale } from '@/lib/content'
import { DRINKS, GRILL, ONDINA, TABLE, type SiteDish } from '@/lib/content/concepts/ondina'

export default function BeachMenu({ locale }: { locale: Locale }) {
  const t = ONDINA[locale].menu
  const other = locale === 'en' ? 'es' : 'en'
  const [show, setShow] = useState(false)
  const group = (title: string, dishes: SiteDish[], big: boolean) => (
    <section className={big ? 'on-group' : 'on-group on-group--small'}>
      <h3 className="cs-italic">{title}</h3>
      <ul>
        {dishes.map(d => (
          <li key={d.en}>
            <span className="on-dish"><b className={big ? 'cs-serif' : undefined}>{d[locale]}</b> <small lang={other}>{d[other]}</small>
              {show ? <small className="on-allergens">{d.allergens.length ? d.allergens.map(a => t.names[a]).join(', ') : t.none}</small> : null}
            </span>
            <span className={big ? 'cs-serif on-price' : 'on-price'}>{d.price}</span>
          </li>
        ))}
      </ul>
    </section>
  )
  return (
    <>
      <div className="on-menu-head">
        <div><h2 className="cs-serif cs-h2">{t.title}</h2><p>{t.body}</p></div>
        <label className="on-switch"><input type="checkbox" role="switch" checked={show} onChange={e => setShow(e.target.checked)} /><i /><span>{t.allergens}</span></label>
      </div>
      <div className="on-menu">{group(t.grill, GRILL, true)}{group(t.table, TABLE, true)}{group(t.drinks, DRINKS, false)}</div>
    </>
  )
}
