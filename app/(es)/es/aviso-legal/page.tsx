import LegalView from '@/components/site/views/LegalView'
import { LEGAL_UI, legalAlternates, legalPath } from '@/lib/content/legal'
import { getContent } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

const t = LEGAL_UI.es.pages['legal-notice']

export const metadata = buildMetadata({
  path: legalPath('es', 'legal-notice'),
  title: t.metaTitle,
  description: t.metaDescription,
  locale: getContent('es').ogLocale,
  languages: legalAlternates('legal-notice'),
})

export default function Page() {
  return <LegalView locale="es" page="legal-notice" />
}
