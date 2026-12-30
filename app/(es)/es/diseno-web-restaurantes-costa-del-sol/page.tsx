import AreaView from '@/components/site/views/AreaView'
import { getContent } from '@/lib/content'
import { COSTA_DEL_SOL, COSTA_DEL_SOL_PATHS } from '@/lib/content/costa-del-sol'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: COSTA_DEL_SOL_PATHS.es,
  title: COSTA_DEL_SOL.es.metaTitle,
  description: COSTA_DEL_SOL.es.metaDescription,
  locale: getContent('es').ogLocale,
  languages: COSTA_DEL_SOL_PATHS,
})

export default function Page() {
  return <AreaView locale="es" area="costa-del-sol" />
}
