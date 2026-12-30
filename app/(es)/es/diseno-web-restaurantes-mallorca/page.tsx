import AreaView from '@/components/site/views/AreaView'
import { getContent } from '@/lib/content'
import { MALLORCA, MALLORCA_PATHS } from '@/lib/content/mallorca'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: MALLORCA_PATHS.es,
  title: MALLORCA.es.metaTitle,
  description: MALLORCA.es.metaDescription,
  locale: getContent('es').ogLocale,
  languages: MALLORCA_PATHS,
})

export default function Page() {
  return <AreaView locale="es" area="mallorca" />
}
