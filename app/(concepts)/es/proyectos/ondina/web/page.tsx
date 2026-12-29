import OndinaSite from '@/components/concepts/OndinaSite'
import { ONDINA } from '@/lib/content/concepts/ondina'
import { conceptMetadata } from '@/lib/work-meta'

export const metadata = conceptMetadata('es', 'ondina', ONDINA.es.meta)

export default function Page() {
  return <OndinaSite locale="es" />
}
