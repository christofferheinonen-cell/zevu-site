import JsonLd from '@/components/JsonLd'
import Block from '@/components/site/work/Blocks'
import Closing from '@/components/site/work/Closing'
import Photo from '@/components/site/work/Photo'
import { bodoni, bodoniItalic } from '@/lib/fonts-bodoni'
import { getContent, pathFor, type Locale } from '@/lib/content'
import { CASES, WORK_PATHS, WORK_UI, casePath, shareImage, type CaseStudy } from '@/lib/content/work'
import { BUSINESS_ID } from '@/lib/business'
import { absoluteUrl } from '@/lib/seo'
import '@/app/work.css'

export default function CaseView({ locale, study }: { locale: Locale; study: CaseStudy }) {
  const c = getContent(locale)
  const t = WORK_UI[locale]
  const x = study.copy[locale]
  const url = absoluteUrl(casePath(locale, study.slug))
  const next = CASES[(CASES.indexOf(study) + 1) % CASES.length]
  const k = study.colors

  // CreativeWork only: the venue is imaginary, so no Restaurant or LocalBusiness.
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: study.name,
      description: x.meta.description,
      image: absoluteUrl(shareImage(study.slug)),
      inLanguage: c.htmlLang,
      url,
      creator: { '@id': BUSINESS_ID },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Zevu', item: absoluteUrl(pathFor(locale, 'home')) },
        { '@type': 'ListItem', position: 2, name: t.nav, item: absoluteUrl(WORK_PATHS[locale]) },
        { '@type': 'ListItem', position: 3, name: study.name, item: url },
      ],
    },
  ]

  return (
    <article
      className={`zw zw--${study.slug} ${bodoni.variable} ${bodoniItalic.variable}`}
      style={{
        ['--deep' as string]: k.deep, ['--light' as string]: k.light, ['--mid' as string]: k.mid,
        ['--card' as string]: k.card, ['--text' as string]: k.text, ['--name' as string]: k.name,
      }}
    >
      {ld.map((d, i) => <JsonLd key={i} data={d} />)}

      <header className="zw-hero">
        <Photo p={x.hero} sizes="(max-width: 760px) 110vw, 100vw" eager />
        <div className="zw-shade" style={{ background: study.shade.hero }} />
        <h1 className="zw-bodoni" lang="es">{study.name}</h1>
        <p className="zw-hero-foot"><span>{x.kind}</span> <span>{t.concept}</span></p>
      </header>

      <section className="zw-pad zw-intro">
        <dl className="zw-facts">
          {x.facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
        </dl>
        <p className="zw-bodoni zw-answer">{x.answer}</p>
      </section>

      {x.blocks.map((b, i) => <Block key={i} b={b} study={study} locale={locale} />)}

      <section className="zw-pad zw-own" aria-labelledby="own-h">
        <h2 id="own-h" className="zw-bodoni zw-h2">{t.takeawaysTitle}</h2>
        <ul>{x.takeaways.map(y => <li key={y}>{y}</li>)}</ul>
      </section>

      <Closing locale={locale} next={next === study ? undefined : next} />
    </article>
  )
}
