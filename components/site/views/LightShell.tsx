import { frauncesLazy, interTightWork } from '@/lib/fonts-work'
import type { Locale } from '@/lib/content'
import ShellFrame from './ShellFrame'

/**
 * SiteShell without the Fraunces preload, for the work section, where the photo should load first. The root 404 page uses
 * it too: Next.js bundles that page with every other one, so its font preloads would end up on all of them.
 */
export default function LightShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <ShellFrame locale={locale} fonts={`${frauncesLazy.variable} ${interTightWork.variable}`}>{children}</ShellFrame>
}
