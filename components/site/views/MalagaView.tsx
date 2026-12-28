import Link from 'next/link'
import Lines from '@/components/site/Lines'
import Button from '@/components/site/Button'
import Faq from '@/components/site/Faq'
import SetMenus from '@/components/site/SetMenus'
import DemoSection from '@/components/site/DemoSection'
import JsonLd from '@/components/JsonLd'
import { ConceptFrame } from '@/components/site/Concepts'
import { Arrow } from '@/components/site/Icons'
import { getContent, pathFor, type Locale } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { MALAGA } from '@/lib/content/malaga'
import { businessRef } from '@/lib/business'
import { absoluteUrl } from '@/lib/seo'

/** Local page for restaurants in Málaga, in the layout of the service pages. */
export default function MalagaView({ locale }: { locale: Locale }) {
  const c = getContent(locale)
  const m = MALAGA[locale]
  const t = c.sectorPage
  const sector = c.sectors.find(s => s.key === 'restaurants')!
  const home = pathFor(locale, 'home')
  const url = absoluteUrl(m.path)
  const concept = (key: string) => c.concepts.find(x => x.key === key)!
  const hero = concept(m.heroConcept)

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: m.metaTitle.replace(' | Zevu', ''),
      description: m.metaDescription,
      inLanguage: c.htmlLang,
      provider: businessRef('ProfessionalService'),
      areaServed: { '@type': 'City', name: 'Málaga', containedInPlace: { '@type': 'Country', name: 'Spain' } },
      url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Zevu', item: absoluteUrl(home) },
        { '@type': 'ListItem', position: 2, name: sector.label, item: absoluteUrl(pathFor(locale, 'restaurants')) },
        { '@type': 'ListItem', position: 3, name: m.crumb, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: c.htmlLang,
      mainEntity: m.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]

  return (
    <>
      {ld.map((d, i) => <JsonLd key={i} data={d} />)}

      <section className="zv-shero" aria-labelledby="m-h">
        <div className="zv-wrap">
          <div className="zv-shero-top" data-rv="">
            <nav className="zv-crumbs" aria-label="Breadcrumb">
              <Link href={home}>Zevu</Link> &nbsp;/&nbsp; <Link href={pathFor(locale, 'restaurants')}>{sector.label}</Link> &nbsp;/&nbsp; {m.crumb}
            </nav>
          </div>
          <Lines as="h1" id="m-h" className="zv-display" lines={[m.headline[0], <em key="e">{m.headline[1]}</em>]} />
          <div className="zv-shero-grid">
            <div data-rv="" style={{ ['--d' as string]: 250 }}>
              <p className="zv-lede">{m.intro}</p>
              <div className="zv-hero-ctas">
                <Button href={`${demoPath(locale)}?type=${encodeURIComponent(sector.leadType)}`}>{t.start}</Button>
                <a href="#prices" className="zv-link">{c.nav.links.prices} ↓</a>
              </div>
            </div>
            <figure className="zv-shero-visual" data-rv="" style={{ ['--d' as string]: 400 }}>
              <ConceptFrame k={hero.key} c={c} />
              <figcaption>
                <span>{t.conceptCaption(hero.name, hero.kind)}</span>
                <Link href={`${home === '/' ? '' : home}/#work`} className="zv-link">{t.allConcepts} <Arrow size={14} /></Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="zv-section" aria-labelledby="local-h">
        <div className="zv-wrap">
          <div className="zv-section-head">
            <div>
              <span className="zv-eyebrow">{m.local.eyebrow}</span>
              <Lines id="local-h" className="zv-h2" lines={[m.local.title[0], <em key="e">{m.local.title[1]}</em>]} />
            </div>
            <p className="zv-lede" data-rv="">{m.local.lede}</p>
          </div>
          <div className="zv-feats" data-rv="">
            {m.local.items.map((f, i) => (
              <div key={f.title} className="zv-feat">
                <span className="zv-feat-n">0{i + 1}</span>
                <h3 className="zv-h3">{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="zv-section" id="features" style={{ paddingTop: 0 }} aria-labelledby="inc-h">
        <div className="zv-wrap">
          <div className="zv-section-head">
            <div>
              <span className="zv-eyebrow">{t.featuresEyebrow}</span>
              <Lines id="inc-h" className="zv-h2" lines={[<span key="t">{m.included.title[0]} <em>{m.included.title[1]}</em></span>]} />
            </div>
          </div>
          <div className="zv-signs">
            {m.included.items.map((x, i) => (
              <div key={x} className="zv-sign" data-rv="" style={{ ['--d' as string]: i * 80 }}>
                <b>0{i + 1}</b>
                <span>{x}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="zv-section zv-work" aria-labelledby="concepts-h">
        <div className="zv-wrap">
          <div className="zv-section-head">
            <div>
              <span className="zv-eyebrow">{m.concepts.eyebrow}</span>
              <Lines id="concepts-h" className="zv-h2" lines={[m.concepts.title[0], <em key="e">{m.concepts.title[1]}</em>]} />
            </div>
            <p className="zv-lede" data-rv="">{m.concepts.lede}</p>
          </div>
          <div className="zv-concepts">
            {m.concepts.keys.map(concept).map(x => (
              <article key={x.key} className="zv-concept">
                <div data-rv=""><ConceptFrame k={x.key} c={c} /></div>
                <div className="zv-concept-meta" data-rv="">
                  <div className="zv-concept-line">
                    <h3 className="zv-h3">{x.name}</h3>
                    <span className="zv-concept-kind">{x.kind} · {c.workSection.conceptLabel}</span>
                  </div>
                  <p>{x.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SetMenus c={c} />
      <Faq items={m.faqs} title={t.faqTitle} eyebrow={c.faq.eyebrow} side={c.faq.side} headings />
      <DemoSection c={c} defaultType={sector.leadType} />
    </>
  )
}
