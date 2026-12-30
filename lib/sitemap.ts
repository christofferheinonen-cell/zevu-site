import 'server-only'
import { absoluteUrl } from '@/lib/seo'
import { CONTENT, pathFor, type Locale } from '@/lib/content'
import { demoPath } from '@/lib/content/demo'
import { AREAS } from '@/lib/content/areas'
import { WORK_PAIRS } from '@/lib/content/work'
import { PAGE_UPDATED } from '@/lib/content/updated'
import { LEGAL_PAGES, LEGAL_UPDATED, legalPath } from '@/lib/content/legal'
import { getAllArticles } from '@/lib/articles/store'
import { articleState } from '@/lib/articles/types'
import { blogPath } from '@/lib/articles/validate'

export interface SitemapEntry {
  loc: string
  lastmod: Date
  changefreq: string
  priority: number
}

/** A date alone counts as noon UTC. */
const pageDate = (value: string) => new Date(value.length === 10 ? `${value}T12:00:00Z` : value)

/** Every public, indexable page. Used by the sitemap and by IndexNow. */
export async function sitemapEntries(now = new Date()): Promise<SitemapEntry[]> {
  const pages = ['home', ...CONTENT.en.sectors.map(s => s.key), 'blog', 'contact'] as const
  const articles = (await getAllArticles()).filter(a => articleState(a, now) === 'live')
  // A new article changes the blog index; articles are sorted newest first.
  const blogUpdated = (locale: Locale) => new Date(articles.find(a => a.locale === locale)?.publishAt ?? now)
  const priority = (p: string) => (p === 'home' ? 1 : p === 'contact' ? 0.5 : 0.8)
  const locales = ['en', 'es'] as const
  const entries: SitemapEntry[] = locales.flatMap(locale =>
    pages.map(p => ({
      loc: absoluteUrl(pathFor(locale, p)),
      lastmod: p === 'blog' ? blogUpdated(locale) : pageDate(PAGE_UPDATED[p]),
      changefreq: p === 'contact' ? 'yearly' : 'monthly',
      priority: priority(p),
    }))
  )
  for (const locale of locales) {
    for (const a of AREAS) {
      entries.push({ loc: absoluteUrl(a.content[locale].path), lastmod: pageDate(PAGE_UPDATED[a.key]), changefreq: 'monthly', priority: 0.8 })
    }
    entries.push({ loc: absoluteUrl(demoPath(locale)), lastmod: pageDate(PAGE_UPDATED.demo), changefreq: 'monthly', priority: 0.8 })
    for (const pair of WORK_PAIRS) {
      entries.push({ loc: absoluteUrl(pair[locale === 'en' ? 0 : 1]), lastmod: pageDate(PAGE_UPDATED.work), changefreq: 'monthly', priority: 0.7 })
    }
    for (const p of LEGAL_PAGES) {
      entries.push({ loc: absoluteUrl(legalPath(locale, p)), lastmod: pageDate(LEGAL_UPDATED), changefreq: 'yearly', priority: 0.3 })
    }
  }
  for (const a of articles) {
    entries.push({ loc: absoluteUrl(blogPath(a.locale, a.slug)), lastmod: new Date(a.updatedAt), changefreq: 'monthly', priority: 0.7 })
  }
  return entries
}
