import 'server-only'
import { getRedis } from '@/lib/redis'
import { SITE_URL } from '@/lib/seo'
import { sitemapEntries } from '@/lib/sitemap'

/*
 * IndexNow tells Bing and other search engines which pages are new, changed or
 * gone. Each run compares the sitemap with the copy saved after the last
 * accepted submission and sends only the differences. The first run has nothing
 * to compare with, so it sends every page.
 */

/** Public by design: it must match the file public/<key>.txt. */
const INDEXNOW_KEY = '817b172c0c93c617b870420740688844'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const SNAPSHOT = 'zevu:indexnow:snapshot'
const LAST = 'zevu:indexnow:last'
const LOCK = 'zevu:indexnow:lock'

type Snapshot = Record<string, string>

export interface IndexNowResult {
  result: 'accepted' | 'rejected' | 'unreachable' | 'nothing-new' | 'busy' | 'no-storage'
  /** HTTP status from IndexNow: 200 or 202 means accepted. */
  status?: number
  urls?: string[]
  commit?: string
  at?: string
}

export async function submitChanges(): Promise<IndexNowResult> {
  const redis = getRedis()
  if (!redis) return { result: 'no-storage' }
  // One run at a time. This also limits how often the public endpoint can trigger a submission.
  if (!(await redis.set(LOCK, 1, { nx: true, ex: 20 }))) return { result: 'busy' }

  const now: Snapshot = Object.fromEntries((await sitemapEntries()).map(e => [e.loc, e.lastmod.toISOString()]))
  const before = (await redis.get<Snapshot>(SNAPSHOT)) ?? {}
  const urls = [
    ...Object.keys(now).filter(u => now[u] !== before[u]),
    ...Object.keys(before).filter(u => !(u in now)),
  ]
  if (!urls.length) return { result: 'nothing-new' }

  const base = { urls, commit: process.env.VERCEL_GIT_COMMIT_SHA, at: new Date().toISOString() }
  let out: IndexNowResult
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })
    out = { result: res.ok ? 'accepted' : 'rejected', status: res.status, ...base }
  } catch {
    out = { result: 'unreachable', ...base }
  }
  // Keep the old snapshot after a failure, so the next run sends the same pages again.
  if (out.result === 'accepted') await redis.set(SNAPSHOT, now)
  await redis.set(LAST, out)
  return out
}

export async function lastSubmission(): Promise<IndexNowResult | null> {
  return (await getRedis()?.get<IndexNowResult>(LAST)) ?? null
}
