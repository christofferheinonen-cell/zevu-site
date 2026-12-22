'use client'

import { useMemo, useRef, useState } from 'react'
import type { GscDaily, GscSummary } from '@/lib/search-console'

type Metric = 'clicks' | 'impressions' | 'ctr' | 'position'

const METRICS: { key: Metric; label: string }[] = [
  { key: 'clicks', label: 'Clicks' },
  { key: 'impressions', label: 'Impressions' },
  { key: 'ctr', label: 'Click-through rate' },
  { key: 'position', label: 'Avg. position' },
]

function fmtMetric(m: Metric, v: number) {
  if (m === 'ctr') return `${(v * 100).toFixed(1)} %`
  if (m === 'position') return Number.isInteger(v) ? String(v) : v.toFixed(1)
  return Math.round(v).toLocaleString('en-GB')
}

function fmtDate(d: string) {
  return new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}

// Round tick step (1/2/2.5/5 x 10^n) so 4 intervals cover the range
function niceStep(range: number, intervals = 4) {
  const raw = range / intervals
  if (raw <= 0) return 1
  const exp = Math.pow(10, Math.floor(Math.log10(raw)))
  const f = raw / exp
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10
  return nice * exp
}

const W = 1000
const H = 260
const PAD = { top: 16, right: 16, bottom: 28, left: 52 }

export default function GscChart({
  daily,
  summary,
}: {
  daily: GscDaily[]
  summary: GscSummary
}) {
  const [metric, setMetric] = useState<Metric>('clicks')
  const [hover, setHover] = useState<number | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const chart = useMemo(() => {
    const vals = daily.map(d => d[metric])
    const invert = metric === 'position' // lower position = better, so plot it upward
    let lo = 0
    let hi: number
    if (invert) {
      lo = 1 // top of the chart is always position #1
      const step = Math.max(1, Math.ceil(niceStep(Math.max(...vals) - 1)))
      hi = lo + step * 4
    } else {
      // integer metrics never need fractional ticks
      const step = niceStep(Math.max(0, ...vals))
      hi = (metric === 'ctr' ? step || 0.01 : Math.max(1, Math.ceil(step))) * 4
    }
    const iw = W - PAD.left - PAD.right
    const ih = H - PAD.top - PAD.bottom
    const x = (i: number) =>
      PAD.left + (daily.length <= 1 ? iw / 2 : (i / (daily.length - 1)) * iw)
    const y = (v: number) => {
      const t = (v - lo) / (hi - lo || 1)
      return PAD.top + (invert ? t : 1 - t) * ih
    }
    const ticks = Array.from({ length: 5 }, (_, i) => lo + ((hi - lo) * i) / 4)
    const path = daily.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d[metric])}`).join('')
    const area = invert
      ? ''
      : `${path}L${x(daily.length - 1)},${y(lo)}L${x(0)},${y(lo)}Z`
    const step = Math.max(1, Math.ceil(daily.length / 8))
    const xLabels = daily
      .map((d, i) => ({ i, d }))
      .filter(({ i }) => i % step === 0 || i === daily.length - 1)
      .filter(({ i }, k, arr) => !(k === arr.length - 2 && arr[arr.length - 1].i - i < step / 2))
    return { x, y, ticks, path, area, xLabels }
  }, [daily, metric])

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current
    if (!svg || daily.length === 0) return
    const rect = svg.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * W
    const iw = W - PAD.left - PAD.right
    const i = Math.round(((px - PAD.left) / iw) * (daily.length - 1))
    setHover(Math.min(daily.length - 1, Math.max(0, i)))
  }

  const h = hover !== null ? daily[hover] : null

  return (
    <>
      <div className="adm-cards" role="tablist" aria-label="Chart metric">
        {METRICS.map(m => (
          <button
            key={m.key}
            type="button"
            role="tab"
            aria-selected={metric === m.key}
            className={`adm-card gsc-metric${metric === m.key ? ' gsc-metric--on' : ''}`}
            onClick={() => setMetric(m.key)}
          >
            <div className="adm-card-num">{fmtMetric(m.key, summary[m.key])}</div>
            <div className="adm-card-label">{m.label}</div>
          </button>
        ))}
      </div>

      <section className="adm-panel gsc-chart">
        {daily.length === 0 ? (
          <p className="adm-empty">No daily data for this period.</p>
        ) : (
          <div className="gsc-chart-wrap">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              className="gsc-svg"
              onPointerMove={onMove}
              onPointerLeave={() => setHover(null)}
              role="img"
              aria-label={`${METRICS.find(m => m.key === metric)?.label} per day`}
            >
              {chart.ticks.map(t => (
                <line
                  key={t}
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={chart.y(t)}
                  y2={chart.y(t)}
                  className="gsc-grid"
                />
              ))}
              {chart.area && <path d={chart.area} className="gsc-area" />}
              <path d={chart.path} className="gsc-line" />
              {h && hover !== null && (
                <>
                  <line
                    x1={chart.x(hover)}
                    x2={chart.x(hover)}
                    y1={PAD.top}
                    y2={H - PAD.bottom}
                    className="gsc-cross"
                  />
                  <circle cx={chart.x(hover)} cy={chart.y(h[metric])} r={5} className="gsc-dot" />
                </>
              )}
            </svg>
            {/* HTML labels so text doesn't stretch with the SVG */}
            {chart.ticks.map(t => (
              <span
                key={t}
                className="gsc-ylabel"
                style={{ top: `${(chart.y(t) / H) * 100}%` }}
              >
                {fmtMetric(metric, t)}
              </span>
            ))}
            {chart.xLabels.map(({ i, d }) => (
              <span
                key={d.date}
                className="gsc-xlabel"
                style={{ left: `${(chart.x(i) / W) * 100}%` }}
              >
                {fmtDate(d.date)}
              </span>
            ))}
            {h && hover !== null && (
              <div
                className="gsc-tip"
                style={{
                  left: `${(chart.x(hover) / W) * 100}%`,
                  transform: `translateX(${hover > daily.length / 2 ? 'calc(-100% - 12px)' : '12px'})`,
                }}
              >
                <div className="gsc-tip-date">{fmtDate(h.date)}</div>
                {METRICS.map(m => (
                  <div key={m.key} className={`gsc-tip-row${m.key === metric ? ' gsc-tip-row--on' : ''}`}>
                    <span>{m.label}</span>
                    <strong>{fmtMetric(m.key, h[m.key])}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </>
  )
}
