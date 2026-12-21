import Link from 'next/link'
import { fetchSearchConsoleData, GscRow } from '@/lib/search-console'
import { GSC_PERIODS as PERIODS, validPeriod, pct, pos, num, shortUrl } from '@/lib/gsc-format'
import GscChart from '@/components/admin/GscChart'

export const dynamic = 'force-dynamic'

type Props = { searchParams: Promise<{ days?: string }> }

export default async function SearchConsolePage({ searchParams }: Props) {
  const { days: daysParam } = await searchParams
  const validDays = validPeriod(daysParam)

  let data: Awaited<ReturnType<typeof fetchSearchConsoleData>> | null = null
  let error: string | null = null

  try {
    data = await fetchSearchConsoleData(validDays)
  } catch (err) {
    error = err instanceof Error ? err.message : 'Unknown error'
  }

  return (
    <>
      <header className="adm-head">
        <div>
          <h1>Google Search Console</h1>
          {data && (
            <p className="adm-sub">
              {data.startDate} – {data.endDate}
            </p>
          )}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {PERIODS.map(p => (
            <Link
              key={p.days}
              href={`/admin/search-console?days=${p.days}`}
              className={`adm-btn ${p.days === validDays ? 'adm-btn--active' : 'adm-btn--ghost'}`}
            >
              {p.label}
            </Link>
          ))}
        </div>
      </header>

      {error ? (
        <div className="adm-panel">
          <p className="adm-empty" style={{ color: '#dc2626' }}>
            Couldn’t load data: {error}
          </p>
          <p className="adm-empty" style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
            Check that <code>GOOGLE_SERVICE_ACCOUNT_JSON</code> and{' '}
            <code>GOOGLE_SEARCH_CONSOLE_SITE_URL</code> are set correctly.
          </p>
        </div>
      ) : data ? (
        <>
          <GscChart daily={data.daily} summary={data.summary} />

          <div className="gsc-stack">
            <section className="adm-panel">
              <div className="adm-panel-head">
                <h2>Best performing pages</h2>
                <span className="adm-sub" style={{ marginTop: 0 }}>Click a page to see its queries</span>
              </div>
              {data.pages.length === 0 ? (
                <p className="adm-empty">No data.</p>
              ) : (
                <div className="adm-tablewrap">
                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Page</th>
                        <th className="adm-num">Clicks</th>
                        <th className="adm-num">Impr.</th>
                        <th className="adm-num">CTR</th>
                        <th className="adm-num">Pos.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.pages.map((row: GscRow, i: number) => (
                        <tr key={i}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                              <Link
                                href={`/admin/search-console/page-queries?url=${encodeURIComponent(row.keys[0])}&days=${validDays}`}
                                className="gsc-pagelink"
                                title={row.keys[0]}
                              >
                                {shortUrl(row.keys[0])}
                              </Link>
                              <a
                                href={row.keys[0]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="gsc-ext"
                                aria-label="Open page in new tab"
                              >
                                ↗
                              </a>
                            </div>
                          </td>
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
            <section className="adm-panel">
              <div className="adm-panel-head">
                <h2>Top queries</h2>
              </div>
              {data.queries.length === 0 ? (
                <p className="adm-empty">No data.</p>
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
                      {data.queries.map((row: GscRow, i: number) => (
                        <tr key={i}>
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

          </div>
        </>
      ) : null}
    </>
  )
}
