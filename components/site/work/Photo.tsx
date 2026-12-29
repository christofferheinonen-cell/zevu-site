import type { WorkPhoto } from '@/lib/content/work'

const url = (p: WorkPhoto, w: number) => `/work/${p.file}-${w}.webp`

/** A cropped photo that fills its parent. `eager` is for the one photo on the first screen. */
export default function Photo({ p, sizes, pos, eager = false }: { p: WorkPhoto; sizes: string; pos?: string; eager?: boolean }) {
  const style = {
    ['--pos' as string]: pos ?? p.pos,
    ['--pos-phone' as string]: pos ?? p.posPhone ?? p.pos,
    filter: p.saturate ? `saturate(${p.saturate})` : undefined,
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="zw-img"
      src={url(p, p.widths[p.widths.length - 1])}
      srcSet={p.widths.map(w => `${url(p, w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={p.alt}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? undefined : 'async'}
    />
  )
}
