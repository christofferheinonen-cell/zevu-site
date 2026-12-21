import LegalView from '@/components/site/views/LegalView'
import { LEGAL_UI, legalAlternates, legalPath } from '@/lib/content/legal'
import { getContent } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'

const t = LEGAL_UI.en.pages['cookies']

export const metadata = buildMetadata({
  path: legalPath('en', 'cookies'),
  title: t.metaTitle,
  description: t.metaDescription,
  locale: getContent('en').ogLocale,
  languages: legalAlternates('cookies'),
})

export default function Page() {
  return <LegalView locale="en" page="cookies" />
}
