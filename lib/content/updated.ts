import type { AreaKey } from './areas'
import type { SectorKey } from './types'

/**
 * When the content of each page last changed, for the sitemap's lastmod and
 * IndexNow. Use YYYY-MM-DD, or a full timestamp for a second change on one day. Update a date only when that page's own content changes. The blog
 * index and articles are dated from the articles themselves.
 */
export const PAGE_UPDATED: Record<'home' | 'contact' | 'demo' | 'work' | AreaKey | SectorKey, string> = {
  home: '2026-12-30T20:00:00Z',
  contact: '2026-12-27',
  demo: '2026-12-29',
  restaurants: '2026-12-30T20:00:00Z',
  bars: '2026-12-30T20:00:00Z',
  'coffee-shops': '2026-12-30T20:00:00Z',
  'other-businesses': '2026-12-30T20:00:00Z',
  malaga: '2026-12-30T20:00:00Z',
  'costa-del-sol': '2026-12-30T20:00:00Z',
  'costa-blanca': '2026-12-30T20:00:00Z',
  mallorca: '2026-12-30T20:00:00Z',
  work: '2026-12-29',
}
