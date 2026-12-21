import LegalView from '@/components/site/views/LegalView'
import { LEGAL_UI, legalAlternates, legalPath } from '@/lib/content/legal'
import { getContent } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

const t = LEGAL_UI.en.pages['privacy']

export const metadata = buildMetadata({
  path: legalPath('en', 'privacy'),
  title: t.metaTitle,
  description: t.metaDescription,
  locale: getContent('en').ogLocale,
  languages: legalAlternates('privacy'),
})

export default function Page() {
  return <LegalView locale="en" page="privacy" />
}
