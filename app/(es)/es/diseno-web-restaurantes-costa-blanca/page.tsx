import AreaView from '@/components/site/views/AreaView'
import { getContent } from '@/lib/content'
import { COSTA_BLANCA, COSTA_BLANCA_PATHS } from '@/lib/content/costa-blanca'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: COSTA_BLANCA_PATHS.es,
  title: COSTA_BLANCA.es.metaTitle,
  description: COSTA_BLANCA.es.metaDescription,
  locale: getContent('es').ogLocale,
  languages: COSTA_BLANCA_PATHS,
})

export default function Page() {
  return <AreaView locale="es" area="costa-blanca" />
}
