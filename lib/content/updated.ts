import type { SectorKey } from './types'

/**
 * When the content of each page last changed (YYYY-MM-DD), for the sitemap's
 * lastmod. Update a date only when that page's own content changes. The blog
 * index and articles are dated from the articles themselves.
 */
export const PAGE_UPDATED: Record<'home' | 'contact' | 'malaga' | SectorKey, string> = {
  home: '2026-12-27',
  contact: '2026-12-27',
  restaurants: '2026-12-28',
  bars: '2026-12-28',
  'coffee-shops': '2026-12-28',
  'other-businesses': '2026-12-28',
  malaga: '2026-12-28',
}
