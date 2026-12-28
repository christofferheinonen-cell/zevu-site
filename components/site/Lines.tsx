import { Fragment, type ElementType, type ReactNode } from 'react'

/**
 * Headline whose lines slide up from a mask when revealed. `label` adds a small
 * line above, inside the same heading; the hidden colon after it makes screen
 * readers pause before the headline.
 */
export default function Lines({
  as: Tag = 'h2',
  lines,
  label,
  className = '',
  delay = 0,
  id,
}: {
  as?: ElementType
  lines: ReactNode[]
  label?: string
  className?: string
  delay?: number
  id?: string
}) {
  return (
    <Tag id={id} className={`zv-lines ${className}`} style={{ ['--d' as string]: delay }}>
      {label ? <span className="zv-eyebrow zv-lines-label" data-rv="">{label}<span className="zv-sr">: </span></span> : null}
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span style={{ ['--i' as string]: i }}>
            <span>{line}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
