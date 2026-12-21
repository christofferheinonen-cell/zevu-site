import LegalView from '@/components/site/views/LegalView'
import { LEGAL_UI, legalAlternates, legalPath } from '@/lib/content/legal'
import { getContent } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

const t = LEGAL_UI.es.pages['cookies']

export const metadata = buildMetadata({
  path: legalPath('es', 'cookies'),
  title: t.metaTitle,
  description: t.metaDescription,
  locale: getContent('es').ogLocale,
  languages: legalAlternates('cookies'),
})

export default function Page() {
  return <LegalView locale="es" page="cookies" />
}
