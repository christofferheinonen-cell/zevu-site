import DemoView from '@/components/landing/DemoView'
import { getContent } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { PREVIEW } from '@/lib/content/preview'
import { buildMetadata } from '@/lib/seo'

const c = getContent('es')

export const metadata = buildMetadata({
  path: demoPath('es'),
  title: PREVIEW.es.meta.title,
  description: PREVIEW.es.meta.description,
  locale: c.ogLocale,
  languages: { en: demoPath('en'), es: demoPath('es') },
})

export default function Page() {
  return <DemoView locale="es" />
}
