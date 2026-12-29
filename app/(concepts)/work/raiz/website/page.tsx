import RaizSite from '@/components/concepts/RaizSite'
import { RAIZ } from '@/lib/content/concepts/raiz'
import { conceptMetadata } from '@/lib/work-meta'

export const metadata = conceptMetadata('en', 'raiz', RAIZ.en.meta)

export default function Page() {
  return <RaizSite locale="en" />
}
