import { absoluteUrl } from '@/lib/seo'
import { CONTENT, pathFor, type Locale } from '@/lib/content'
import { MALAGA_PATHS } from '@/lib/content/malaga'
import { PAGE_UPDATED } from '@/lib/content/updated'
import { getAllArticles } from '@/lib/articles/store'
import { articleState } from '@/lib/articles/types'
import { blogPath } from '@/lib/articles/validate'
import { LEGAL_PAGES, LEGAL_UPDATED, legalPath } from '@/lib/content/legal'

// Rebuilt hourly so new and scheduled articles appear without a redeploy.
export const revalidate = 3600

interface Entry {
  loc: string
  lastmod: Date
  changefreq: string
  priority: number
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const now = new Date()

  const pages = ['home', ...CONTENT.en.sectors.map(s => s.key), 'blog', 'contact'] as const
  const articles = (await getAllArticles()).filter(a => articleState(a, now) === 'live')
  // A new article changes the blog index; articles are sorted newest first.
  const blogUpdated = (locale: Locale) => articles.find(a => a.locale === locale)?.publishAt ?? now
  const priority = (p: string) => (p === 'home' ? 1 : p === 'contact' ? 0.5 : 0.8)
  const entries: Entry[] = (['en', 'es'] as const).flatMap(locale =>
    pages.map(p => ({
      loc: absoluteUrl(pathFor(locale, p)),
      lastmod: new Date(p === 'blog' ? blogUpdated(locale) : `${PAGE_UPDATED[p]}T12:00:00Z`),
      changefreq: p === 'contact' ? 'yearly' : 'monthly',
      priority: priority(p),
    }))
  )
  for (const locale of ['en', 'es'] as const) {
    entries.push({ loc: absoluteUrl(MALAGA_PATHS[locale]), lastmod: new Date(`${PAGE_UPDATED.malaga}T12:00:00Z`), changefreq: 'monthly', priority: 0.8 })
    for (const p of LEGAL_PAGES) {
      entries.push({ loc: absoluteUrl(legalPath(locale, p)), lastmod: new Date(`${LEGAL_UPDATED}T12:00:00Z`), changefreq: 'yearly', priority: 0.3 })
    }
  }
  for (const a of articles) {
    entries.push({ loc: absoluteUrl(blogPath(a.locale, a.slug)), lastmod: new Date(a.updatedAt), changefreq: 'monthly', priority: 0.7 })
  }

  const urls = entries
    .map(
      e => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${e.lastmod.toISOString()}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n')

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  })
}
