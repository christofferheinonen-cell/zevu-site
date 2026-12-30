import type { SiteContent } from '@/lib/content'
import { DEMO } from '@/lib/content/demo'
import { CONTACT_EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from '@/lib/seo'
import Lines from './Lines'
import { WhatsAppButton } from './WhatsApp'
import DemoForm from '@/components/landing/DemoForm'

/** Closing section on the home and sector and area pages: the free 24-hour demo offer and its form. `short` is the version with less text, on the home and area pages. */
export default function DemoSection({ c, defaultType, short = false }: { c: SiteContent; defaultType?: string; short?: boolean }) {
  const d = DEMO[c.locale]
  return (
    <section className="zv-section zv-contact" id="contact" aria-labelledby="contact-h">
      <div className="zv-wrap zv-contact-grid">
        <div>
          <span className="zv-eyebrow">{d.eyebrow}</span>
          <Lines id="contact-h" className="zv-h2" lines={[d.title[0], d.title[1]]} />
          <p className="zv-contact-body" data-rv="">{short ? d.short.lede : d.lede}</p>
          {short ? null : (
            <ul className="zv-demo-points" data-rv="">
              {d.points.map(p => <li key={p}>{p}</li>)}
            </ul>
          )}
          <div className="zv-contact-direct" data-rv="">
            <small>{c.contact.skip}</small>
            <a href={`mailto:${CONTACT_EMAIL}`} className="zv-link">{CONTACT_EMAIL}</a>
            {WHATSAPP_NUMBER ? (
              <div className="zv-contact-wa">
                <WhatsAppButton label={c.contact.whatsapp} />
                <span>{PHONE_DISPLAY}</span>
              </div>
            ) : null}
          </div>
        </div>
        <div data-rv="" style={{ ['--d' as string]: 150 }}>
          <DemoForm f={d.form} locale={c.locale} types={c.contact.types} defaultType={defaultType} headingId="section-demo-h" notice={short ? d.short.notice : undefined} />
        </div>
      </div>
    </section>
  )
}
