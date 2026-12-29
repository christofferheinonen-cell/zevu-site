import type { Bottle, Soil } from '@/lib/content/concepts/raiz'

/** Same numbers on the server and in the browser. */
function random(seed: number) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}
const n = (x: number) => Math.round(x * 10) / 10

const GROUND: Record<Soil, { base: string; tones: string[]; draw: (r: () => number) => string; count: number; line?: boolean }> = {
  granite: { base: '#6f655c', tones: ['#8f857a', '#4d453f', '#b3a899', '#7d6a5b'], count: 420, draw: r => { const x = r() * 1000, y = r() * 300, a = 3 + r() * 9; return `M${n(x)} ${n(y)}l${n(a)} ${n(-a * r())}l${n(a * 0.6)} ${n(a)}l${n(-a * 1.3)} ${n(a * 0.4)}z` } },
  limestone: { base: '#c3a878', tones: ['#d6c094', '#ab8f60', '#e2d0a8'], count: 70, draw: r => { const x = r() * 1000 - 60, y = r() * 300, w = 60 + r() * 170, h = 6 + r() * 16; return `M${n(x)} ${n(y)}l${n(w)} ${n(-3 + r() * 6)}l${n(4 + r() * 8)} ${n(h)}l${n(-w)} ${n(-2 + r() * 5)}z` } },
  slate: { base: '#3f444a', tones: ['#565d65', '#2c3035', '#6b737c', '#49453f'], count: 150, draw: r => { const x = r() * 1050 - 40, y = r() * 300, w = 40 + r() * 110; return `M${n(x)} ${n(y)}l${n(w)} ${n(-w * 0.34)}l${n(5 + r() * 9)} ${n(5 + r() * 5)}l${n(-w)} ${n(w * 0.34)}z` } },
  volcanic: { base: '#251c1a', tones: ['#3a2b27', '#120d0c', '#7a2f1f', '#46362f'], count: 260, draw: r => { const x = r() * 1000, y = r() * 300, a = 2 + r() * 11; return `M${n(x)} ${n(y)}a${n(a)} ${n(a * 0.75)} 0 1 0 ${n(a * 2)} 0a${n(a)} ${n(a * 0.75)} 0 1 0 ${n(-a * 2)} 0z` } },
  chalk: { base: '#e3d8bf', tones: ['#f0e8d5', '#cfc2a4', '#d9ccb0'], count: 60, draw: r => { const x = r() * 1000, y = r() * 300, w = 20 + r() * 90; return `M${n(x)} ${n(y)}l${n(w)} ${n(8 + r() * 14)}l${n(-w * 0.5)} ${n(10 + r() * 16)}l${n(-w * 0.7)} ${n(-8 - r() * 8)}z` } },
  sand: { base: '#b28a58', tones: ['#c9a272', '#96703f', '#d8b88a'], count: 520, draw: r => { const x = r() * 1000, y = r() * 300, a = 0.8 + r() * 2.2; return `M${n(x)} ${n(y)}h${n(a * 1.6)}v${n(a)}h${n(-a * 1.6)}z` } },
}

const PATHS = Object.fromEntries((Object.keys(GROUND) as Soil[]).map((k, i) => {
  const g = GROUND[k]
  const r = random(97 + i * 1301)
  const byTone = g.tones.map(() => '')
  for (let c = 0; c < g.count; c++) byTone[Math.floor(r() * g.tones.length)] += g.draw(r)
  return [k, byTone]
})) as Record<Soil, string[]>

/** The ground the wine grew in, drawn for each kind of soil. */
export function Ground({ soil }: { soil: Soil }) {
  return (
    <svg key={soil} className="rz-ground" viewBox="0 0 1000 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d="M0 14C90 4 170 22 270 12s190-10 290 2 200 8 280-2 120 4 160 0V300H0Z" fill={GROUND[soil].base} />
      <clipPath id={`rz-${soil}`}><path d="M0 14C90 4 170 22 270 12s190-10 290 2 200 8 280-2 120 4 160 0V300H0Z" /></clipPath>
      <g clipPath={`url(#rz-${soil})`}>{PATHS[soil].map((d, i) => <path key={i} d={d} fill={GROUND[soil].tones[i]} />)}</g>
    </svg>
  )
}

export function BottleArt({ b }: { b: Bottle }) {
  const words = b.grape.split(' ')
  const lines = words.length > 2 ? [words[0], words.slice(1).join(' ')] : [b.grape]
  return (
    <svg className="rz-bottle" viewBox="0 0 240 760" aria-hidden="true">
      <path className="rz-glass" fill={b.glass} d="M92 22h56v190c0 62 76 74 76 160v388H16V372c0-86 76-98 76-160Z" />
      <path fill="#fff" opacity=".13" d="M104 120h9v96c0 62-72 84-72 160v384H30V376c0-86 74-100 74-164Z" />
      <path fill="#e9c998" d="M90 14a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6v104H90Z" />
      <path fill="#4a0f1c" opacity=".3" d="M90 40h60v3H90z" />
      <g className="rz-label">
        <path fill="#64172a" d="M16 392h208v268H16z" />
        <text x="32" y="462" fontSize="76" className="rz-t">Raíz</text>
        <text x="32" y="522" fontSize="27" className="rz-t">Wine with</text>
        <text x="32" y="550" fontSize="27" className="rz-t"><tspan className="rz-i">dirt</tspan> on it.</text>
        {lines.map((l, i) => <text key={l} x="32" y={(lines.length > 1 ? 606 : 622) + i * 17} fontSize="13.5" className="rz-s">{l}</text>)}
        <text x="32" y="641" fontSize="13.5" className="rz-s">{b.region}</text>
        <text x="208" y="641" fontSize="13.5" textAnchor="end" className="rz-s">75 cl</text>
      </g>
    </svg>
  )
}
