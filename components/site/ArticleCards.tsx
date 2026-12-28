import Link from 'next/link'
import ArticleCover from './ArticleCover'
import { sectorLabel } from './views/BlogIndexView'
import type { Locale } from '@/lib/content'
import type { Article } from '@/lib/articles/types'
import { blogPath } from '@/lib/articles/validate'

/** Row of article cards: "Keep reading" on articles and the guides on service pages. */
export default function ArticleCards({ locale, articles }: { locale: Locale; articles: Article[] }) {
  return (
    <div className="zv-cards">
      {articles.map(a => (
        <Link key={a.id} href={blogPath(locale, a.slug)} className="zv-card">
          <ArticleCover a={a} label={sectorLabel(locale, a.sector)} size="sm" />
          <h3>{a.title}</h3>
          <p>{a.excerpt}</p>
        </Link>
      ))}
    </div>
  )
}
