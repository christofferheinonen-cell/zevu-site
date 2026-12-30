import type { ReactNode } from 'react'
import Lines from './Lines'

/** Rows that open on tap. Opening one closes the others with the same `name`. */
export function FoldRows({ items, name, headings = false }: { items: { q: string; a: ReactNode }[]; name: string; headings?: boolean }) {
  return (
    <div className="zv-faq" data-rv="">
      {items.map(f => (
        <details key={f.q} name={name}>
          <summary>{headings ? <h3>{f.q}</h3> : f.q}<span className="zv-faq-plus" aria-hidden="true" /></summary>
          <div className="zv-faq-a"><div><p>{f.a}</p></div></div>
        </details>
      ))}
    </div>
  )
}

export default function Faq({
  items,
  title,
  eyebrow,
  side,
  headings = false,
}: {
  items: { q: string; a: string }[]
  title: [string, string]
  eyebrow: string
  /** Line under the title. */
  side?: string
  /** Mark each question up as an h3. */
  headings?: boolean
}) {
  return (
    <section className="zv-section" aria-labelledby="faq-h">
      <div className="zv-wrap zv-faq-grid">
        <div className="zv-faq-side">
          <span className="zv-eyebrow">{eyebrow}</span>
          <Lines id="faq-h" className="zv-h2" lines={[title[0], title[1]]} />
          {side ? <p data-rv="">{side}</p> : null}
        </div>
        <FoldRows items={items} name="faq" headings={headings} />
      </div>
    </section>
  )
}
