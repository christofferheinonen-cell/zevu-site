'use client'
import { useLayoutEffect, useRef } from 'react'

/**
 * Thank-you message that replaces a sent form. It is much shorter than the
 * form, so on phones the page would otherwise be left scrolled past it.
 */
export default function FormDone({ eyebrow, title, body, heading: Heading }: { eyebrow: string; title: string; body: string; heading: 'h2' | 'h3' }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.focus({ preventScroll: true })
    // Before paint and without the site's smooth scrolling, so nothing visibly jumps.
    el.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [])
  return (
    <div className="zv-form zv-form--done" role="status" ref={ref} tabIndex={-1}>
      <div className="zv-form-done">
        <span className="zv-eyebrow">{eyebrow}</span>
        <Heading className="zv-h3">{title}</Heading>
        <p>{body}</p>
      </div>
    </div>
  )
}
