import Link from 'next/link'
import Rotator from '@/components/site/Rotator'
import Marquee from '@/components/site/Marquee'
import Lines from '@/components/site/Lines'
import Button from '@/components/site/Button'
import SectorIndex from '@/components/site/SectorIndex'
import Concepts from '@/components/site/Concepts'
import SetMenus from '@/components/site/SetMenus'
import Process from '@/components/site/Process'
import Faq from '@/components/site/Faq'
import DemoSection from '@/components/site/DemoSection'
import Photo from '@/components/site/work/Photo'
import { Arrow } from '@/components/site/Icons'
import JsonLd from '@/components/JsonLd'
import { getContent, keepPrice, type Locale } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { HOME_PHOTOS } from '@/lib/content/home-photos'
import { WORK_PATHS } from '@/lib/content/work'

export default function HomeView({ locale }: { locale: Locale }) {
  const c = getContent(locale)
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: c.htmlLang,
    mainEntity: c.faq.items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const s = c.sectorsSection
  const w = c.workSection

  return (
    <>
      <JsonLd data={faqLd} />

      <section className="zv-hero" aria-labelledby="hero-h">
        <div className="zv-wrap">
          <span className="zv-eyebrow" data-rv="">{c.hero.eyebrow}</span>
          <div className="zv-hero-grid">
            <h1 id="hero-h" className="zv-display zv-lines">
              <span style={{ ['--i' as string]: 0 }}><span>{c.hero.lead}</span></span>
              <span style={{ ['--i' as string]: 1 }}>
                <span>
                  <span className="zv-sr">{c.hero.rotating[0]}</span>
                  <Rotator words={c.hero.rotating} />
                </span>
              </span>
            </h1>
            <div className="zv-hero-foot">
              <div data-rv="" style={{ ['--d' as string]: 300 }}>
                <p className="zv-lede">{keepPrice(c.hero.body.replace('{price}', `${c.menu.items[0].price} ${c.menu.vat}`))}</p>
                <div className="zv-hero-ctas">
                  <Button href={demoPath(locale)}>{c.hero.primary}</Button>
                  <a href="#work" className="zv-link">{c.hero.secondary} ↓</a>
                </div>
              </div>
            </div>
            <div className="zv-hero-photo">
              <Photo p={HOME_PHOTOS[locale].hero} className="zv-photo" sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1440px) 43vw, 611px" eager />
            </div>
          </div>
        </div>
        <Marquee items={c.marquee} />
      </section>

      <section className="zv-section zv-problem" aria-label={c.problem.aria}>
        <div className="zv-wrap zv-problem-grid">
          <span className="zv-eyebrow" data-rv="">{c.problem.eyebrow}</span>
          <div>
            <p className="zv-problem-text" data-rv="">
              {c.problem.statement[0]} <span className="zv-dim">{c.problem.statement[1]}</span>{' '}
              {c.problem.fix}
            </p>
          </div>
        </div>
      </section>

      <section className="zv-section" style={{ paddingTop: 0 }} aria-labelledby="sectors-h">
        <div className="zv-wrap">
          <div className="zv-section-head">
            <div>
              <span className="zv-eyebrow">{s.eyebrow}</span>
              <Lines id="sectors-h" className="zv-h2" lines={[s.title[0], s.title[1], s.title[2]]} />
            </div>
          </div>
          <SectorIndex c={c} />
        </div>
      </section>

      <section className="zv-section" id="work" aria-labelledby="work-h">
        <div className="zv-wrap">
          <div className="zv-section-head">
            <div>
              <span className="zv-eyebrow">{w.eyebrow}</span>
              <Lines id="work-h" className="zv-h2" lines={[w.title[0], w.title[1]]} />
            </div>
            <p className="zv-lede" data-rv="">{w.lede}</p>
          </div>
          <Concepts c={c} />
          <Link href={WORK_PATHS[locale]} className="zv-link" style={{ marginTop: 56 }}>{w.more} <Arrow size={14} /></Link>
        </div>
      </section>

      <SetMenus c={c} />
      <Process c={c} />
      <Faq items={c.faq.items} title={c.faq.title} eyebrow={c.faq.eyebrow} />
      <DemoSection c={c} short />
    </>
  )
}
