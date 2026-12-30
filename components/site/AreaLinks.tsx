import { Fragment } from 'react'
import Link from 'next/link'
import type { Locale } from '@/lib/content'
import type { Area } from '@/lib/content/areas'

/** Links to local pages inside a sentence: "in Málaga, on the Costa Blanca or in Mallorca". */
export default function AreaLinks({ locale, areas, last }: { locale: Locale; areas: Area[]; last: string }) {
  return areas.map((a, i) => (
    <Fragment key={a.key}>
      {i === 0 ? '' : i === areas.length - 1 ? ` ${last} ` : ', '}
      <Link href={a.content[locale].path} style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>{a.inArea[locale]}</Link>
    </Fragment>
  ))
}
