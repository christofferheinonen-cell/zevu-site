import Link from 'next/link'
import type { Locale } from '@/lib/content'
import { casePath, type CaseStudy } from '@/lib/content/work'
import Tilt from './Tilt'
import Photo from './work/Photo'

/** The website screenshot from a case study, in the same frame as the drawn concepts. Links to the case study. */
export default function CaseFrame({ study, locale }: { study: CaseStudy; locale: Locale }) {
  const site = study.copy[locale].blocks.find(b => b.type === 'website')!
  return (
    <Link href={casePath(locale, study.slug)} tabIndex={-1}>
      <Tilt className="zv-frame">
        <div style={{ aspectRatio: '16 / 10' }}>
          <Photo p={site.desktop} className="zv-photo" sizes="(max-width: 760px) calc(100vw - 32px), 50vw" />
        </div>
      </Tilt>
    </Link>
  )
}
