import 'server-only'
import { createSign } from 'node:crypto'

function base64url(input: string | Buffer): string {
  const b64 = Buffer.isBuffer(input)
    ? input.toString('base64')
    : Buffer.from(input).toString('base64')
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

async function getAccessToken(): Promise<string> {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  if (!raw) throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON not set')
  const sa = JSON.parse(raw) as { client_email: string; private_key: string }

  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const payload = base64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters.readonly',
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

  if (!res.ok) throw new Error(`GSC token error: ${await res.text()}`)
  const data = (await res.json()) as { access_token: string }
  return data.access_token
}

export type GscRow = {
  keys: string[]
  clicks: number
  impressions: number
  ctr: number
  position: number
}

export type GscSummary = {
  clicks: number
  impressions: number
  ctr: number
  position: number
}

export type GscDaily = {
  date: string
  clicks: number
  impressions: number
  ctr: number
  position: number
}

export type GscData = {
  daily: GscDaily[]
  queries: GscRow[]
  pages: GscRow[]
  summary: GscSummary
  startDate: string
  endDate: string
}

function fmt(d: Date): string {
  return d.toISOString().slice(0, 10)
}

type QueryBody = Record<string, unknown>

async function gscClient(days: number) {
  const siteUrl = process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL
  if (!siteUrl) throw new Error('GOOGLE_SEARCH_CONSOLE_SITE_URL not set')

  const token = await getAccessToken()
  const endDate = new Date()
  endDate.setDate(endDate.getDate() - 3) // GSC data has ~3 day delay
  const startDate = new Date(endDate)
  startDate.setDate(startDate.getDate() - days)

  const base = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`
  const dateRange = { startDate: fmt(startDate), endDate: fmt(endDate) }

  async function query(body: QueryBody): Promise<GscRow[]> {
    const res = await fetch(base, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...dateRange, ...body }),
    })
    if (!res.ok) throw new Error(`GSC query error: ${await res.text()}`)
    const data = (await res.json()) as { rows?: GscRow[] }
    return data.rows ?? []
  }

  return { query, ...dateRange }
}

function pageFilter(page: string) {
  return {
    dimensionFilterGroups: [
      { filters: [{ dimension: 'page', operator: 'equals', expression: page }] },
    ],
  }
}

function toSummary(row?: GscRow): GscSummary {
  return row
    ? { clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position }
    : { clicks: 0, impressions: 0, ctr: 0, position: 0 }
}

function toDaily(rows: GscRow[]): GscDaily[] {
  return rows
    .map(r => ({ date: r.keys[0], clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export async function fetchSearchConsoleData(days = 28): Promise<GscData> {
  const { query, startDate, endDate } = await gscClient(days)

  const [queries, pages, totals, daily] = await Promise.all([
    query({ dimensions: ['query'], rowLimit: 25 }),
    query({ dimensions: ['page'], rowLimit: 50 }),
    query({ rowLimit: 1 }),
    query({ dimensions: ['date'], rowLimit: 500 }),
  ])

  return {
    daily: toDaily(daily),
    queries,
    pages,
    summary: toSummary(totals[0]),
    startDate,
    endDate,
  }
}

export type GscPageDetail = {
  page: string
  daily: GscDaily[]
  queries: GscRow[]
  summary: GscSummary
  startDate: string
  endDate: string
}

export async function fetchPageQueries(page: string, days = 28): Promise<GscPageDetail> {
  const { query, startDate, endDate } = await gscClient(days)
  const filter = pageFilter(page)

  const [queries, totals, daily] = await Promise.all([
    query({ ...filter, dimensions: ['query'], rowLimit: 1000 }),
    query({ ...filter, rowLimit: 1 }),
    query({ ...filter, dimensions: ['date'], rowLimit: 500 }),
  ])

  return {
    page,
    daily: toDaily(daily),
    queries,
    summary: toSummary(totals[0]),
    startDate,
    endDate,
  }
}
