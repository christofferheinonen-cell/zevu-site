import type { SiteContent } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import Lines from './Lines'
import Button from './Button'

export default function SetMenus({ c }: { c: SiteContent }) {
  const MENU = c.menu
  return (
    <section className="zv-section zv-menu" id="prices" aria-labelledby="prices-h">
      <div className="zv-wrap">
        <div className="zv-section-head">
          <div>
            <span className="zv-eyebrow">{MENU.eyebrow}</span>
            <Lines id="prices-h" className="zv-h2" lines={[MENU.title[0], MENU.title[1]]} />
          </div>
          <p className="zv-menu-note" data-rv="">{MENU.note}</p>
        </div>
        <div className="zv-menu-card" data-rv="">
          {MENU.items.map(item => (
            <div key={item.name} className="zv-dish">
              <div className="zv-dish-name">{item.name}</div>
              <div className="zv-dish-price">{item.from ? `${item.from} ` : null}{item.price}<small className="zv-vat">{MENU.vat}</small></div>
              <div className="zv-dish-sub">{item.sub}</div>
              <ul>{item.lines.map(l => <li key={l}>{l}</li>)}</ul>
              <Button href={`${demoPath(c.locale)}?package=${encodeURIComponent(item.name)}`} variant="light" size="sm">
                {MENU.order}
              </Button>
            </div>
          ))}
        </div>
        <div className="zv-care" data-rv="">
          <b>{MENU.care.name}</b>
          <p>{MENU.care.body}</p>
          <span>{MENU.care.price}<small className="zv-vat">{MENU.vat}</small></span>
        </div>
      </div>
    </section>
  )
}
