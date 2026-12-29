import Nav from './Nav'
import { PATH_PAIRS, getContent, pathFor, type Locale } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { MALAGA_PATHS } from '@/lib/content/malaga'
import { WORK_PAIRS } from '@/lib/content/work'

/**
 * The site navigation with its links filled in, shared by the normal pages and the demo landing page.
 * `work` replaces the link to the homepage's work section; the demo landing page doesn't pass it.
 */
export default function SiteNav({ locale, work, overPhoto }: { locale: Locale; work?: { href: string; label: string }; overPhoto?: string[] }) {
  const c = getContent(locale)
  const home = pathFor(locale, 'home')
  const anchor = (id: string) => `${home === '/' ? '' : home}/#${id}`
  const sectorLinks = c.sectors
    .filter(s => s.key !== 'other-businesses')
    .map(s => ({ href: pathFor(locale, s.key), label: s.label }))
  const other = c.sectors.find(s => s.key === 'other-businesses')!

  return (
    <Nav
      locale={locale}
      homeHref={home}
      contactHref={demoPath(locale)}
      links={[...sectorLinks, work ?? { href: anchor('work'), label: c.nav.links.work }, { href: anchor('prices'), label: c.nav.links.prices }, { href: pathFor(locale, 'blog'), label: c.blog.nav }]}
      sheetExtra={[{ href: pathFor(locale, 'other-businesses'), label: other.label }, { href: pathFor(locale, 'contact'), label: c.nav.contact }]}
      t={{ start: c.nav.start, menu: c.nav.menu, close: c.nav.close, clock: c.nav.clock, home: c.nav.home, langLabel: c.nav.langLabel, whatsapp: c.contact.whatsapp }}
      pairs={[...PATH_PAIRS, [demoPath('en'), demoPath('es')], [MALAGA_PATHS.en, MALAGA_PATHS.es], ...WORK_PAIRS]}
      overPhoto={overPhoto}
    />
  )
}
