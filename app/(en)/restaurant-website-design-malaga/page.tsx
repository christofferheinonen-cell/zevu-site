import AreaView from '@/components/site/views/AreaView'
import { getContent } from '@/lib/content'
import { MALAGA, MALAGA_PATHS } from '@/lib/content/malaga'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: MALAGA_PATHS.en,
  title: MALAGA.en.metaTitle,
  description: MALAGA.en.metaDescription,
  locale: getContent('en').ogLocale,
  languages: MALAGA_PATHS,
})

export default function Page() {
  return <AreaView locale="en" area="malaga" />
}
