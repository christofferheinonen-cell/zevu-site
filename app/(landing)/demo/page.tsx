import DemoView from '@/components/landing/DemoView'
import { getContent } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { PREVIEW } from '@/lib/content/preview'
import { buildMetadata } from '@/lib/seo'

const c = getContent('en')

export const metadata = buildMetadata({
  path: demoPath('en'),
  title: PREVIEW.en.meta.title,
  description: PREVIEW.en.meta.description,
  locale: c.ogLocale,
  languages: { en: demoPath('en'), es: demoPath('es') },
})

export default function Page() {
  return <DemoView locale="en" />
}
