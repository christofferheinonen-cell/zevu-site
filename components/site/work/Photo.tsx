import { preload } from 'react-dom'
import type { WorkPhoto } from '@/lib/content/work'

const url = (p: WorkPhoto, w: number, type = 'webp') => `/work/${p.file}-${w}.${type}`
const srcSet = (p: WorkPhoto, type: string) => p.widths.map(w => `${url(p, w, type)} ${w}w`).join(', ')

/** A cropped photo that fills its parent. `eager` is for the one photo on the first screen. */
export default function Photo({ p, sizes, pos, eager = false, className = 'zw-img' }: { p: WorkPhoto; sizes: string; pos?: string; eager?: boolean; className?: string }) {
  // React preloads an eager <img> by itself, but not one inside <picture>.
  if (eager) preload(url(p, p.widths[0], 'avif'), { as: 'image', type: 'image/avif', imageSrcSet: srcSet(p, 'avif'), imageSizes: sizes, fetchPriority: 'high' })
  const style = {
    ['--pos' as string]: pos ?? p.pos,
    ['--pos-phone' as string]: pos ?? p.posPhone ?? p.pos,
    filter: p.saturate ? `saturate(${p.saturate})` : undefined,
  }
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(p, 'avif')} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={className}
        src={url(p, p.widths[p.widths.length - 1])}
        srcSet={srcSet(p, 'webp')}
        sizes={sizes}
        width={p.width}
        height={p.height}
        alt={p.alt}
        style={style}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding={eager ? undefined : 'async'}
      />
    </picture>
  )
}
