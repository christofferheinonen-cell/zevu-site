import WorkIndexView from '@/components/site/views/WorkIndexView'
import { workMetadata } from '@/lib/work-meta'

export const metadata = workMetadata('en')

export default function Page() {
  return <WorkIndexView locale="en" />
}
