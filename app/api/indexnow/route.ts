import { NextRequest, NextResponse } from 'next/server'
import { lastSubmission, submitChanges } from '@/lib/indexnow'

/*
 * Called after each production deploy by .github/workflows/indexnow.yml.
 * Needs no login: it only ever sends this site's own changed sitemap pages.
 */
export const dynamic = 'force-dynamic'

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } })
const isProduction = () => process.env.VERCEL_ENV === 'production'

/** The last submission and IndexNow's response code. */
export async function GET() {
  try {
    return json(await lastSubmission())
  } catch {
    return json({ error: 'storage' }, 503)
  }
}

export async function POST(req: NextRequest) {
  if (!isProduction()) return json({ error: 'production only' }, 403)
  // The caller names the commit it deployed, so an older deployment still being served doesn't answer for it.
  const wanted = req.nextUrl.searchParams.get('commit')
  const running = process.env.VERCEL_GIT_COMMIT_SHA
  if (wanted && running && wanted !== running) return json({ error: 'not live yet' }, 409)
  try {
    const out = await submitChanges()
    return json(out, out.result === 'busy' ? 429 : 200)
  } catch (err) {
    console.error('[indexnow]', err)
    return json({ error: 'failed' }, 503)
  }
}
