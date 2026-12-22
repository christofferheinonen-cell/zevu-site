import type { SiteContent } from '@/lib/content'
import { DEMO } from '@/lib/content/demo'
import { CONTACT_EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from '@/lib/seo'
import Lines from './Lines'
import DemoForm from '@/components/landing/DemoForm'

/** Closing section on the home and sector pages: the free 24-hour demo offer and its form. */
export default function DemoSection({ c, defaultType }: { c: SiteContent; defaultType?: string }) {
  const d = DEMO[c.locale]
  return (
    <section className="zv-section zv-contact" id="contact" aria-labelledby="contact-h">
      <div className="zv-wrap zv-contact-grid">
        <div>
          <span className="zv-eyebrow">{d.eyebrow}</span>
          <Lines id="contact-h" className="zv-h2" lines={[d.title[0], <em key="e">{d.title[1]}</em>]} />
          <p className="zv-contact-body" data-rv="">{d.lede}</p>
          <ul className="zv-demo-points zv-demo-points--light" data-rv="">
            {d.points.map(p => <li key={p}>{p}</li>)}
          </ul>
          <div className="zv-contact-direct" data-rv="">
            <small>{c.contact.skip}</small>
            <a href={`mailto:${CONTACT_EMAIL}`} className="zv-link" style={{ fontSize: 'inherit', fontWeight: 400 }}>{CONTACT_EMAIL}</a>
            {WHATSAPP_NUMBER ? (
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="zv-link" style={{ fontSize: 'inherit', fontWeight: 400 }}>
                {c.contact.whatsapp}: {PHONE_DISPLAY}
              </a>
            ) : null}
          </div>
        </div>
        <div data-rv="" style={{ ['--d' as string]: 150 }}>
          <DemoForm f={d.form} locale={c.locale} types={c.contact.types} defaultType={defaultType} headingId="section-demo-h" />
        </div>
      </div>
    </section>
  )
}
