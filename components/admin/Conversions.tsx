import type { Ga4Conversion, Ga4Data } from '@/lib/analytics'
import { LEAD_EVENT, WHATSAPP_EVENT } from '@/lib/ga'

const DETAIL_ROWS = 50

const num = (n: number) => n.toLocaleString('en-GB')
const EVENT_LABELS: Record<string, string> = { [LEAD_EVENT]: 'Form sent', [WHATSAPP_EVENT]: 'WhatsApp click' }
const eventLabel = (e: string) => EVENT_LABELS[e] ?? e
/** GA4 leaves the landing page empty when a visit has no page view. */
const known = (path: string) => path !== '' && path !== '(not set)'

function PagePath({ path }: { path: string }) {
  if (!known(path)) return <>Unknown</>
  return (
    <a href={`https://www.zevu.cc${path}`} target="_blank" rel="noopener noreferrer" className="adm-link">
      {path}
    </a>
  )
}

type Totals = { forms: number; whatsapp: number; other: number }

/** Kept apart: a WhatsApp click is not a sent message, so it must not be added to the forms. */
function totals(rows: Ga4Conversion[], key: (c: Ga4Conversion) => string) {
  const map = new Map<string, Totals>()
  for (const r of rows) {
    const t = map.get(key(r)) ?? { forms: 0, whatsapp: 0, other: 0 }
    t[r.event === LEAD_EVENT ? 'forms' : r.event === WHATSAPP_EVENT ? 'whatsapp' : 'other'] += r.count
    map.set(key(r), t)
  }
  return [...map].sort(([, a], [, b]) => b.forms - a.forms || b.whatsapp - a.whatsapp || b.other - a.other)
}

/** Where conversions came from: by channel, by first page of the visit, and every combination. */
export default function Conversions({ data, enquiries }: { data: Ga4Data; enquiries: number | null }) {
  const { conversions: rows, conversionsError } = data
  const forms = rows.reduce((n, r) => (r.event === LEAD_EVENT ? n + r.count : n), 0)
  const channels = totals(rows, r => r.channel)
  const landings = totals(rows, r => r.landingPage)
  const hasOther = rows.some(r => r.event !== LEAD_EVENT && r.event !== WHATSAPP_EVENT)
  const sessions = new Map(data.topSources.map(s => [s.source, s.sessions]))

  return (
    <>
      <section className="adm-panel" style={{ marginBottom: '16px' }}>
        <div className="adm-panel-head">
          <h2>Conversions</h2>
        </div>
        {conversionsError ? (
          <p className="adm-empty" style={{ color: '#dc2626' }}>Couldn’t load conversions: {conversionsError}</p>
        ) : (
          <>
            {enquiries !== null ? (
              <p className="adm-empty">
                Analytics recorded {num(forms)} sent {forms === 1 ? 'form' : 'forms'}. The Enquiries
                page has {num(enquiries)} from the same period. Visitors who don’t accept analytics cookies
                are missing here, and so are forms sent before this tracking was added. WhatsApp counts are
                clicks on the button or link, not messages received.
              </p>
            ) : null}
            {rows.length === 0 ? (
              <p className="adm-empty">No conversions in this period. New ones can take up to 48 hours to appear.</p>
            ) : (
              <div className="adm-tablewrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Conversion</th>
                      <th>Channel</th>
                      <th>Source / medium</th>
                      <th>Landing page</th>
                      <th>Converted on</th>
                      <th className="adm-num">Count</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(0, DETAIL_ROWS).map((r, i) => (
                      <tr key={i}>
                        <td className="adm-nowrap">{eventLabel(r.event)}</td>
                        <td className="adm-nowrap">{r.channel}</td>
                        <td>{r.source}</td>
                        <td><PagePath path={r.landingPage} /></td>
                        <td><PagePath path={r.page} /></td>
                        <td className="adm-num">{num(r.count)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {rows.length > DETAIL_ROWS ? (
              <p className="adm-empty">Showing the top {DETAIL_ROWS} of {num(rows.length)} combinations. The totals below include all of them.</p>
            ) : null}
          </>
        )}
      </section>

      {rows.length > 0 ? (
        <div className="adm-grid2" style={{ marginBottom: '16px' }}>
          <section className="adm-panel">
            <div className="adm-panel-head">
              <h2>Conversions by channel</h2>
            </div>
            <div className="adm-tablewrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Channel</th>
                    <th className="adm-num">Forms</th>
                    <th className="adm-num">WhatsApp</th>
                    {hasOther ? <th className="adm-num">Other</th> : null}
                    <th className="adm-num">Sessions</th>
                  </tr>
                </thead>
                <tbody>
                  {channels.map(([channel, n]) => (
                    <tr key={channel}>
                      <td>{channel}</td>
                      <td className="adm-num">{num(n.forms)}</td>
                      <td className="adm-num">{num(n.whatsapp)}</td>
                      {hasOther ? <td className="adm-num">{num(n.other)}</td> : null}
                      <td className="adm-num">{sessions.has(channel) ? num(sessions.get(channel)!) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="adm-panel">
            <div className="adm-panel-head">
              <h2>Conversions by landing page</h2>
            </div>
            <div className="adm-tablewrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>First page of the visit</th>
                    <th className="adm-num">Forms</th>
                    <th className="adm-num">WhatsApp</th>
                    {hasOther ? <th className="adm-num">Other</th> : null}
                  </tr>
                </thead>
                <tbody>
                  {landings.map(([path, n]) => (
                    <tr key={path}>
                      <td><PagePath path={path} /></td>
                      <td className="adm-num">{num(n.forms)}</td>
                      <td className="adm-num">{num(n.whatsapp)}</td>
                      {hasOther ? <td className="adm-num">{num(n.other)}</td> : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      ) : null}
    </>
  )
}
