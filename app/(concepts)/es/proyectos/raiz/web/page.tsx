import RaizSite from '@/components/concepts/RaizSite'
import { RAIZ } from '@/lib/content/concepts/raiz'
import { conceptMetadata } from '@/lib/work-meta'

export const metadata = conceptMetadata('es', 'raiz', RAIZ.es.meta)

export default function Page() {
  return <RaizSite locale="es" />
}
