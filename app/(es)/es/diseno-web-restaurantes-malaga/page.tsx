import MalagaView from '@/components/site/views/MalagaView'
import { getContent } from '@/lib/content'
import { MALAGA, MALAGA_PATHS } from '@/lib/content/malaga'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: MALAGA_PATHS.es,
  title: MALAGA.es.metaTitle,
  description: MALAGA.es.metaDescription,
  locale: getContent('es').ogLocale,
  languages: MALAGA_PATHS,
})

export default function Page() {
  return <MalagaView locale="es" />
}
