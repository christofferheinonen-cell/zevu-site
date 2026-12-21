'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { DemoContent } from '@/lib/content/demo'
import { Arrow } from './Icons'

const KEY = 'zv-demobar-closed'

/**
 * Floating call to action for the free 24-hour demo, shown on blog pages once
 * the reader has scrolled past the intro. Hides near the footer so it never
 * covers the page's own links, and stays closed for the session once dismissed.
 */
export default function DemoBar({ t, href }: { t: DemoContent['bar']; href: string }) {
  const [show, setShow] = useState(false)
  const [closed, setClosed] = useState(true)

  useEffect(() => {
    setClosed(sessionStorage.getItem(KEY) === '1')
    const onScroll = () => {
      const y = window.scrollY
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 700
      setShow(y > 500 && !nearEnd)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  if (closed) return null
  const visible = show
  return (
    <div className={`zv-demobar${visible ? ' is-in' : ''}`} role="complementary" aria-label={t.text} aria-hidden={!visible} inert={!visible}>
      <div className="zv-demobar-in">
        <p>
          <b>{t.text}</b>
          <span>{t.sub}</span>
        </p>
        <Link href={href} className="zv-btn zv-btn--sm">
          <span className="zv-demobar-long">{t.cta}</span>
          <span className="zv-demobar-short">{t.ctaShort}</span>
          <span className="zv-btn-ico"><Arrow size={14} /></span>
        </Link>
        <button
          type="button"
          className="zv-demobar-x"
          aria-label={t.close}
          onClick={() => {
            sessionStorage.setItem(KEY, '1')
            setClosed(true)
          }}
        >
          ×
        </button>
      </div>
    </div>
  )
}
