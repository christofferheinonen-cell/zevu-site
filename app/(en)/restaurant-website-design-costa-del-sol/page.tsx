import AreaView from '@/components/site/views/AreaView'
import { getContent } from '@/lib/content'
import { COSTA_DEL_SOL, COSTA_DEL_SOL_PATHS } from '@/lib/content/costa-del-sol'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: COSTA_DEL_SOL_PATHS.en,
  title: COSTA_DEL_SOL.en.metaTitle,
  description: COSTA_DEL_SOL.en.metaDescription,
  locale: getContent('en').ogLocale,
  languages: COSTA_DEL_SOL_PATHS,
})

export default function Page() {
  return <AreaView locale="en" area="costa-del-sol" />
}
