import Link from 'next/link'
import Lines from '@/components/site/Lines'
import Button from '@/components/site/Button'
import Faq, { FoldRows } from '@/components/site/Faq'
import SetMenus from '@/components/site/SetMenus'
import DemoSection from '@/components/site/DemoSection'
import JsonLd from '@/components/JsonLd'
import AreaLinks from '@/components/site/AreaLinks'
import CaseFrame from '@/components/site/CaseFrame'
import { ConceptFrame } from '@/components/site/Concepts'
import { Arrow } from '@/components/site/Icons'
import { getContent, keepPrice, pathFor, type Locale } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { AREA_SHARED, INE_TABLE, type SourcedText } from '@/lib/content/area-shared'
import { AREAS, AREA_UI, type AreaKey } from '@/lib/content/areas'
import { WORK_PATHS, WORK_UI, casePath, findCase } from '@/lib/content/work'
import { businessRef } from '@/lib/business'
import { absoluteUrl } from '@/lib/seo'

const underline = { textDecoration: 'underline', textUnderlineOffset: 4 }

function Sourced({ text, locale }: { text: SourcedText; locale: Locale }) {
  if (typeof text === 'string') return text
  return <>{text[0]}<a href={INE_TABLE[locale]} style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>{text[1]}</a>{text[2]}</>
}

/** Local page for restaurants in one area, in the layout of the service pages. */
export default function AreaView({ locale, area: key }: { locale: Locale; area: AreaKey }) {
  const c = getContent(locale)
  const area = AREAS.find(a => a.key === key)!
  const m = area.content[locale]
  const shared = AREA_SHARED[locale]
  const ui = AREA_UI[locale]
  const t = c.sectorPage
  const sector = c.sectors.find(s => s.key === 'restaurants')!
  const home = pathFor(locale, 'home')
  const url = absoluteUrl(m.path)
  const concept = (key: string) => c.concepts.find(x => x.key === key)!
  const heroCase = 'caseSlug' in m.hero ? { ...findCase(m.hero.caseSlug)!, kind: m.hero.kind } : null
  const hero = 'concept' in m.hero ? concept(m.hero.concept) : null

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: m.metaTitle.replace(' | Zevu', ''),
      description: m.metaDescription,
      inLanguage: c.htmlLang,
      provider: businessRef('ProfessionalService'),
      areaServed: { ...area.schema, containedInPlace: { '@type': 'Country', name: 'Spain' } },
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

      <section className="zv-shero zv-shero--area" aria-labelledby="m-h">
        <div className="zv-wrap">
          <div className="zv-shero-top" data-rv="">
            <nav className="zv-crumbs" aria-label="Breadcrumb">
              <Link href={home}>Zevu</Link> &nbsp;/&nbsp; <Link href={pathFor(locale, 'restaurants')}>{sector.label}</Link> &nbsp;/&nbsp; {m.crumb}
            </nav>
          </div>
          <Lines as="h1" id="m-h" className="zv-display" lines={[m.headline[0], m.headline[1]]} />
          <div className="zv-shero-grid">
            <div data-rv="" style={{ ['--d' as string]: 250 }}>
              <p className="zv-lede">{keepPrice(m.intro)}</p>
              <div className="zv-hero-ctas">
                <Button href={`${demoPath(locale)}?type=${encodeURIComponent(sector.leadType)}`}>{t.start}</Button>
              </div>
            </div>
            <figure className="zv-shero-visual" data-rv="" style={{ ['--d' as string]: 400 }}>
              {hero ? <ConceptFrame k={hero.key} c={c} /> : null}
              {heroCase ? <CaseFrame study={heroCase} locale={locale} /> : null}
              <figcaption>
                {hero ? (
                  <>
                    <span>{t.conceptCaption(hero.name, hero.kind)}</span>
                    <Link href={`${home === '/' ? '' : home}/#work`} className="zv-link">{t.moreConcepts} <Arrow size={14} /></Link>
                  </>
                ) : null}
                {heroCase ? (
                  <>
                    <span>{t.conceptCaption(heroCase.name, heroCase.kind)}</span>
                    <Link href={casePath(locale, heroCase.slug)} className="zv-link">{WORK_UI[locale].cardLink(heroCase.name)} <Arrow size={14} /></Link>
                  </>
                ) : null}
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
              <Lines id="local-h" className="zv-h2" lines={[m.local.title[0], m.local.title[1]]} />
            </div>
            <p className="zv-lede" data-rv="">{m.local.lede}</p>
          </div>
          <FoldRows items={m.local.items.map(f => ({ q: f.title, a: <Sourced text={f.body} locale={locale} /> }))} name="local" headings />
        </div>
      </section>

      <section className="zv-section" style={{ paddingTop: 0 }} aria-labelledby="concepts-h">
        <div className="zv-wrap">
          <div className="zv-section-head">
            <div>
              <span className="zv-eyebrow">{shared.concepts.eyebrow}</span>
              <Lines id="concepts-h" className="zv-h2" lines={[shared.concepts.title[0], shared.concepts.title[1]]} />
            </div>
            <p className="zv-lede" data-rv="">{shared.concepts.lede}</p>
          </div>
          <div className="zv-concepts">
            {m.concepts.map(concept).map(x => (
              <article key={x.key} className="zv-concept">
                <div data-rv=""><ConceptFrame k={x.key} c={c} /></div>
                <div className="zv-concept-meta" data-rv="">
                  <div className="zv-concept-line">
                    <h3 className="zv-h3">{x.name}</h3>
                    <span className="zv-concept-kind">{x.kind} · {c.workSection.conceptLabel}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {m.more ? <Link href={WORK_PATHS[locale]} className="zv-link" style={{ marginTop: 56 }}>{m.more.work} <Arrow size={14} /></Link> : null}
        </div>
      </section>

      <SetMenus c={c} />
      <Faq items={m.faqs} title={t.faqTitle} eyebrow={c.faq.eyebrow} headings />
      <section className="zv-section" style={{ paddingTop: 0 }}>
        <div className="zv-wrap">
          <p className="zv-lede" data-rv="">
            {m.more ? <>{m.more.before} <Link href={m.more.href} style={underline}>{m.more.text}</Link>{m.more.after} </> : null}
            {ui.others} <AreaLinks locale={locale} areas={AREAS.filter(a => a.key !== key)} last={ui.and} />.
          </p>
        </div>
      </section>
      <DemoSection c={c} defaultType={sector.leadType} short />
    </>
  )
}
