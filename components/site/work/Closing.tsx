import Link from 'next/link'
import type { Locale } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { WORK_UI, casePath, type CaseStudy } from '@/lib/content/work'

export default function Closing({ locale, next }: { locale: Locale; next?: CaseStudy }) {
  const t = WORK_UI[locale]
  return (
    <section className="zw-pad zw-end" aria-labelledby="end-h">
      <h2 id="end-h" className="zw-fraunces">{t.end.title}</h2>
      <p className="zw-text">{t.end.body}</p>
      <Link href={demoPath(locale)} className="zw-btn">{t.end.cta}</Link>
      {next ? (
        <Link href={casePath(locale, next.slug)} className="zw-next">
          <span>{t.next}</span>
          <span className="zw-bodoni">{next.name}</span>
        </Link>
      ) : null}
    </section>
  )
}
