import LegalView from '@/components/site/views/LegalView'
import { LEGAL_UI, legalAlternates, legalPath } from '@/lib/content/legal'
import { getContent } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

const t = LEGAL_UI.es.pages['privacy']

export const metadata = buildMetadata({
  path: legalPath('es', 'privacy'),
  title: t.metaTitle,
  description: t.metaDescription,
  locale: getContent('es').ogLocale,
  languages: legalAlternates('privacy'),
})

export default function Page() {
  return <LegalView locale="es" page="privacy" />
}
