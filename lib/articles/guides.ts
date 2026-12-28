import 'server-only'
import { unstable_cache } from 'next/cache'
import type { Locale, SectorKey } from '@/lib/content/types'
import { guidesFor, hasGuides } from './related'
import { getLiveArticles } from './store'

// Article storage is read uncached, which would make the service pages render
// on every request. Caching the result keeps them static, refreshed like the blog.
const cachedGuides = unstable_cache(
  async (locale: Locale, sector: SectorKey) => guidesFor(sector, await getLiveArticles(locale)),
  ['sector-guides'],
  { revalidate: 300 }
)

/** Live articles for a service page's guides section. */
export async function sectorGuides(locale: Locale, sector: SectorKey) {
  return hasGuides(sector) ? cachedGuides(locale, sector) : []
}
