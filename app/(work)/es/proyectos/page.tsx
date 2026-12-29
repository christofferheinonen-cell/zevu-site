import WorkIndexView from '@/components/site/views/WorkIndexView'
import { workMetadata } from '@/lib/work-meta'

export const metadata = workMetadata('es')

export default function Page() {
  return <WorkIndexView locale="es" />
}
