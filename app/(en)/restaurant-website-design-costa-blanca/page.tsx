import AreaView from '@/components/site/views/AreaView'
import { getContent } from '@/lib/content'
import { COSTA_BLANCA, COSTA_BLANCA_PATHS } from '@/lib/content/costa-blanca'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: COSTA_BLANCA_PATHS.en,
  title: COSTA_BLANCA.en.metaTitle,
  description: COSTA_BLANCA.en.metaDescription,
  locale: getContent('en').ogLocale,
  languages: COSTA_BLANCA_PATHS,
})

export default function Page() {
  return <AreaView locale="en" area="costa-blanca" />
}
