import AreaView from '@/components/site/views/AreaView'
import { getContent } from '@/lib/content'
import { MALLORCA, MALLORCA_PATHS } from '@/lib/content/mallorca'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: MALLORCA_PATHS.en,
  title: MALLORCA.en.metaTitle,
  description: MALLORCA.en.metaDescription,
  locale: getContent('en').ogLocale,
  languages: MALLORCA_PATHS,
})

export default function Page() {
  return <AreaView locale="en" area="mallorca" />
}
