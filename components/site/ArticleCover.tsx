import type { Article } from '@/lib/articles/types'
import { articleArt } from './ArticleArt'

/** The article's photo, else its drawing (ArticleArt), else a flat colour with its topic. */
export default function ArticleCover({ a, label, size = 'lg' }: { a: Article; label: string; size?: 'lg' | 'sm' }) {
  if (a.coverImage) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`zv-cover zv-cover--${size}`} src={a.coverImage} alt={a.coverAlt} loading={size === 'sm' ? 'lazy' : 'eager'} />
  }
  const art = articleArt(a.group)
  if (art) {
    return (
      <div className={`zv-cover zv-cover--${size}`} aria-hidden="true">
        <svg className="zv-art" viewBox="0 0 120 90" focusable="false"><path className="zv-art-spot" d={art.spot} /><path d={art.line} /></svg>
      </div>
    )
  }
  return (
    <div className={`zv-cover zv-cover--${size}`} aria-hidden="true">
      <span className="zv-cover-label">{label}</span>
      <span className="zv-cover-kw">{a.focusKeyword || a.title}</span>
    </div>
  )
}
