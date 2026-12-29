import { fraunces, interTight } from '@/lib/fonts'
import type { Locale } from '@/lib/content'
import ShellFrame from './ShellFrame'

export default function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <ShellFrame locale={locale} fonts={`${fraunces.variable} ${interTight.variable}`}>{children}</ShellFrame>
}
