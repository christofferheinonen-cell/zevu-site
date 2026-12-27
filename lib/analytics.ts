import 'server-only'
import { createSign } from 'node:crypto'
import { LEAD_EVENT, WHATSAPP_EVENT } from './ga'

function base64url(input: string | Buffer): string {
  const b64 = Buffer.isBuffer(input)
    ? input.toString('base64')
    : Buffer.from(input).toString('base64')
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

async function getAccessToken(scope: string): Promise<string> {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  if (!raw) throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON not set')
  const sa = JSON.parse(raw) as { client_email: string; private_key: string }

  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const payload = base64url(
    JSON.stringify({
      iss: sa.client_email,
      scope,
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  )

  const sign = createSign('RSA-SHA256')
  sign.update(`${header}.${payload}`)
  const sig = base64url(sign.sign(sa.private_key))
  const jwt = `${header}.${payload}.${sig}`

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  })

  if (!res.ok) throw new Error(`GA4 token error: ${await res.text()}`)
  const data = (await res.json()) as { access_token: string }
  return data.access_token
}

export type Ga4Row = Record<string, string>

export type Ga4Summary = {
  sessions: number
  users: number
  newUsers: number
  pageviews: number
  avgSessionDuration: number
  bounceRate: number
}

/** Conversions that share the same event, origin and pages. */
export type Ga4Conversion = {
  event: string
  channel: string
  /** e.g. "google / organic" */
  source: string
  /** First page of the visit. */
  landingPage: string
  /** Page the visitor was on when they converted. */
  page: string
  count: number
}

export type Ga4Data = {
  summary: Ga4Summary
  topPages: { path: string; pageviews: number; users: number }[]
  topSources: { source: string; sessions: number; users: number }[]
  conversions: Ga4Conversion[]
  /** Set when only the conversions report failed. */
  conversionsError?: string
  startDate: string
  endDate: string
}

type Ga4Report = { rows?: { dimensionValues: { value: string }[]; metricValues: { value: string }[] }[] }

function fmt(d: Date): string {
  return d.toISOString().slice(0, 10)
}

function metricVal(row: { metricValues: { value: string }[] }, idx: number): number {
  return Number(row.metricValues[idx]?.value ?? 0)
}

function dimVal(row: { dimensionValues: { value: string }[] }, idx: number): string {
  return row.dimensionValues[idx]?.value ?? ''
}

export async function fetchGa4Data(days = 28): Promise<Ga4Data> {
  const propertyId = process.env.GOOGLE_GA4_PROPERTY_ID
  if (!propertyId) throw new Error('GOOGLE_GA4_PROPERTY_ID not set')

  const token = await getAccessToken('https://www.googleapis.com/auth/analytics.readonly')

  const endDate = new Date()
  const startDate = new Date(endDate)
  startDate.setDate(startDate.getDate() - days)

  const base = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
  const dateRange = { startDate: fmt(startDate), endDate: fmt(endDate) }

  const runReport = async (body: object): Promise<Ga4Report> => {
    const res = await fetch(base, { method: 'POST', headers, body: JSON.stringify({ dateRanges: [dateRange], ...body }) })
    if (!res.ok) {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null
      throw new Error(err?.error?.message ?? `GA4 report error ${res.status}`)
    }
    return res.json()
  }

  let conversionsError: string | undefined

  const [summaryData, pagesData, sourcesData, convData] = await Promise.all([
    // Overall summary metrics
    runReport({
      metrics: [
        { name: 'sessions' },
        { name: 'totalUsers' },
        { name: 'newUsers' },
        { name: 'screenPageViews' },
        { name: 'averageSessionDuration' },
        { name: 'bounceRate' },
      ],
    }),
    // Top pages
    runReport({
      dimensions: [{ name: 'pagePath' }],
      metrics: [{ name: 'screenPageViews' }, { name: 'totalUsers' }],
      orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
      limit: 20,
    }),
    // Traffic sources
    runReport({
      dimensions: [{ name: 'sessionDefaultChannelGroup' }],
      metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      limit: 20,
    }),
    // Conversions: the site's own form and WhatsApp events, plus anything marked as a key event in GA4
    runReport({
      dimensions: [
        { name: 'eventName' },
        { name: 'sessionDefaultChannelGroup' },
        { name: 'sessionSourceMedium' },
        { name: 'landingPage' },
        { name: 'pagePath' },
      ],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: {
        orGroup: {
          expressions: [
            { filter: { fieldName: 'eventName', inListFilter: { values: [LEAD_EVENT, WHATSAPP_EVENT] } } },
            { filter: { fieldName: 'isKeyEvent', stringFilter: { value: 'true' } } },
          ],
        },
      },
      orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
      limit: 10000,
    }).catch((err): Ga4Report => {
      conversionsError = err instanceof Error ? err.message : String(err)
      return {}
    }),
  ])

  const sr = summaryData.rows?.[0]
  const summary: Ga4Summary = sr
    ? {
        sessions: metricVal(sr, 0),
        users: metricVal(sr, 1),
        newUsers: metricVal(sr, 2),
        pageviews: metricVal(sr, 3),
        avgSessionDuration: metricVal(sr, 4),
        bounceRate: metricVal(sr, 5),
      }
    : { sessions: 0, users: 0, newUsers: 0, pageviews: 0, avgSessionDuration: 0, bounceRate: 0 }

  const topPages = (pagesData.rows ?? []).map(r => ({
    path: dimVal(r, 0),
    pageviews: metricVal(r, 0),
    users: metricVal(r, 1),
  }))

  const topSources = (sourcesData.rows ?? []).map(r => ({
    source: dimVal(r, 0),
    sessions: metricVal(r, 0),
    users: metricVal(r, 1),
  }))

  const conversions = (convData.rows ?? []).map(r => ({
    event: dimVal(r, 0),
    channel: dimVal(r, 1),
    source: dimVal(r, 2),
    landingPage: dimVal(r, 3),
    page: dimVal(r, 4),
    count: metricVal(r, 0),
  }))

  return {
    summary,
    topPages,
    topSources,
    conversions,
    conversionsError,
    startDate: fmt(startDate),
    endDate: fmt(endDate),
  }
}
