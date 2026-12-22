export const GSC_PERIODS = [
  { label: '7 days', days: 7 },
  { label: '28 days', days: 28 },
  { label: '90 days', days: 90 },
]

export function validPeriod(raw?: string) {
  const days = Number(raw ?? '28')
  return GSC_PERIODS.some(p => p.days === days) ? days : 28
}

export const pct = (n: number) => `${(n * 100).toFixed(1)} %`
export const pos = (n: number) => n.toFixed(1)
export const num = (n: number) => n.toLocaleString('en-GB')

export function shortUrl(url: string) {
  try {
    const u = new URL(url)
    return u.pathname === '/' ? u.hostname : u.pathname
  } catch {
    return url
  }
}
