import Link from 'next/link'
import { fetchPageQueries, GscPageDetail } from '@/lib/search-console'
import { GSC_PERIODS, validPeriod, pct, pos, num, shortUrl } from '@/lib/gsc-format'
import GscChart from '@/components/admin/GscChart'

export const dynamic = 'force-dynamic'

type Props = { searchParams: Promise<{ url?: string; days?: string }> }

export default async function PageQueriesPage({ searchParams }: Props) {
  const { url, days: daysParam } = await searchParams
  const validDays = validPeriod(daysParam)

  let data: GscPageDetail | null = null
  let error: string | null = null

  if (!url) {
    error = 'No page selected.'
  } else {
    try {
      data = await fetchPageQueries(url, validDays)
    } catch (err) {
      error = err instanceof Error ? err.message : 'Unknown error'
    }
  }

  return (
    <>
      <header className="adm-head">
        <div style={{ minWidth: 0 }}>
          <Link href={`/admin/search-console?days=${validDays}`} className="adm-back">
            ← Search Console
          </Link>
          <h1 style={{ overflowWrap: 'anywhere' }}>{url ? shortUrl(url) : 'Page'}</h1>
          {url && (
            <p className="adm-sub">
              <a href={url} target="_blank" rel="noopener noreferrer" className="adm-link">
                {url}
              </a>
              {data && (
                <>
                  {' · '}
                  {data.startDate} – {data.endDate}
                </>
              )}
            </p>
          )}
        </div>
        {url && (
          <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
            {GSC_PERIODS.map(p => (
              <Link
                key={p.days}
                href={`/admin/search-console/page-queries?url=${encodeURIComponent(url)}&days=${p.days}`}
                className={`adm-btn ${p.days === validDays ? 'adm-btn--active' : 'adm-btn--ghost'}`}
              >
                {p.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {error ? (
        <div className="adm-panel">
          <p className="adm-empty" style={{ color: '#dc2626' }}>
            Couldn’t load data: {error}
          </p>
        </div>
      ) : data ? (
        <>
          <GscChart daily={data.daily} summary={data.summary} />

          <section className="adm-panel">
            <div className="adm-panel-head">
              <h2>Queries this page ranks for</h2>
              <span className="adm-sub" style={{ marginTop: 0 }}>
                {num(data.queries.length)} {data.queries.length === 1 ? 'query' : 'queries'}
              </span>
            </div>
            {data.queries.length === 0 ? (
              <p className="adm-empty">No queries recorded for this page in this period.</p>
            ) : (
              <div className="adm-tablewrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Query</th>
                      <th className="adm-num">Clicks</th>
                      <th className="adm-num">Impr.</th>
                      <th className="adm-num">CTR</th>
                      <th className="adm-num">Pos.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.queries.map(row => (
                      <tr key={row.keys[0]}>
                        <td>{row.keys[0]}</td>
                        <td className="adm-num">{num(row.clicks)}</td>
                        <td className="adm-num">{num(row.impressions)}</td>
                        <td className="adm-num">{pct(row.ctr)}</td>
                        <td className="adm-num">{pos(row.position)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      ) : null}
    </>
  )
}
