import LegalView from '@/components/site/views/LegalView'
import { LEGAL_UI, legalAlternates, legalPath } from '@/lib/content/legal'
import { getContent } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

const t = LEGAL_UI.en.pages['legal-notice']

export const metadata = buildMetadata({
  path: legalPath('en', 'legal-notice'),
  title: t.metaTitle,
  description: t.metaDescription,
  locale: getContent('en').ogLocale,
  languages: legalAlternates('legal-notice'),
})

export default function Page() {
  return <LegalView locale="en" page="legal-notice" />
}
