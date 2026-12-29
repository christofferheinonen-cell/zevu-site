import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Closing from '@/components/site/work/Closing'
import Photo from '@/components/site/work/Photo'
import { bodoni } from '@/lib/fonts-bodoni'
import { getContent, pathFor, type Locale } from '@/lib/content'
import { CASES, WORK_PATHS, WORK_UI, casePath, shareImage } from '@/lib/content/work'
import { BUSINESS_ID } from '@/lib/business'
import { absoluteUrl } from '@/lib/seo'
import '@/app/work.css'

export default function WorkIndexView({ locale }: { locale: Locale }) {
  const c = getContent(locale)
  const t = WORK_UI[locale]
  const url = absoluteUrl(WORK_PATHS[locale])
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: t.meta.title.replace(' | Zevu', ''),
      description: t.meta.description,
      image: absoluteUrl(shareImage(CASES[0].slug)),
      inLanguage: c.htmlLang,
      url,
      creator: { '@id': BUSINESS_ID },
      hasPart: CASES.map(x => ({ '@type': 'CreativeWork', name: x.name, url: absoluteUrl(casePath(locale, x.slug)) })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Zevu', item: absoluteUrl(pathFor(locale, 'home')) },
        { '@type': 'ListItem', position: 2, name: t.nav, item: url },
      ],
    },
  ]
  return (
    <div className={`zw ${bodoni.variable}`}>
      {ld.map((d, i) => <JsonLd key={i} data={d} />)}
      <header className="zw-pad zw-index-head">
        <h1 className="zw-fraunces">{t.title}</h1>
        <p>{t.intro}</p>
      </header>
      <ul className="zw-grid">
        {CASES.map(x => {
          const y = x.copy[locale]
          return (
            <li key={x.slug}>
              <Link href={casePath(locale, x.slug)}>
                <div className="zw-thumb">
                  <Photo p={y.hero} pos={y.cardPos} sizes="(max-width: 760px) calc(100vw - 40px), 46vw" />
                  <div className="zw-shade" style={{ background: x.shade.card }} />
                  <h2 className="zw-bodoni" style={{ color: x.colors.name }} lang="es">{x.name}</h2>
                </div>
                <p><span>{y.kind}</span> <span>{t.concept}</span></p>
              </Link>
            </li>
          )
        })}
      </ul>
      <Closing locale={locale} />
    </div>
  )
}
