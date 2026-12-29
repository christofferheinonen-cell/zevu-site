import type { Article } from '@/lib/articles/types'

/** Flat colour cover with the article's topic, when there's no photo. */
export default function ArticleCover({ a, label, size = 'lg' }: { a: Article; label: string; size?: 'lg' | 'sm' }) {
  if (a.coverImage) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`zv-cover zv-cover--${size}`} src={a.coverImage} alt={a.coverAlt} loading={size === 'sm' ? 'lazy' : 'eager'} />
  }
  return (
    <div className={`zv-cover zv-cover--${size}`} aria-hidden="true">
      <span className="zv-cover-label">{label}</span>
      <span className="zv-cover-kw">{a.focusKeyword || a.title}</span>
    </div>
  )
}
