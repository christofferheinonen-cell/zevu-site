'use client'
import { useEffect, useState } from 'react'

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: false })

/** Live local time in Spain. Renders a stable placeholder until hydrated. */
export function SpainTime() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(t)
  }, [])
  return <span suppressHydrationWarning>{now ? fmt.format(now) : '--:--'}</span>
}

export default function Clock({ label = 'Spain' }: { label?: string }) {
  return (
    <span className="zv-clock">
      <span className="zv-clock-dot" aria-hidden="true" />
      {label} <SpainTime />
    </span>
  )
}
