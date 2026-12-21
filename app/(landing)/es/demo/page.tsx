import DemoView from '@/components/landing/DemoView'
import { getContent } from '@/lib/content'
import { DEMO, demoPath } from '@/lib/content/demo'
import { buildMetadata } from '@/lib/seo'

const c = getContent('es')

export const metadata = buildMetadata({
  path: demoPath('es'),
  title: DEMO.es.meta.title,
  description: DEMO.es.meta.description,
  locale: c.ogLocale,
  languages: { en: demoPath('en'), es: demoPath('es') },
})

export default function Page() {
  return <DemoView locale="es" />
}
