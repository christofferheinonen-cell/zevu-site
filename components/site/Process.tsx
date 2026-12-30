import type { SiteContent } from '@/lib/content'
import Lines from './Lines'

export default function Process({ c }: { c: SiteContent }) {
  const PROCESS = c.process
  return (
    <section className="zv-section" id="process" aria-labelledby="process-h">
      <div className="zv-wrap">
        <div className="zv-section-head">
          <div>
            <span className="zv-eyebrow">{PROCESS.eyebrow}</span>
            <Lines id="process-h" className="zv-h2" lines={[PROCESS.title[0], PROCESS.title[1]]} />
          </div>
        </div>
        <ol className="zv-courses">
          {PROCESS.steps.map((s, i) => (
            <li key={s.course} className="zv-course" data-rv="" style={{ ['--d' as string]: i * 120 }}>
              <span className="zv-course-name">{s.course}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
