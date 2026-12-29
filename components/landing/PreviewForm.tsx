'use client'
import { useEffect, useRef, useState } from 'react'
import type { Locale, SiteContent } from '@/lib/content'
import { LEGAL_UI } from '@/lib/content/legal'
import type { PreviewContent } from '@/lib/content/preview'
import { parseContact } from '@/lib/contact'
import FormDone from '@/components/site/FormDone'
import FormPrivacy from '@/components/site/FormPrivacy'
import { Arrow } from '@/components/site/Icons'
import { trackGaLead } from '@/lib/ga'
import { trackLead } from '@/lib/meta-pixel'

type Status = 'idle' | 'sending' | 'done'
type Field = 'company' | 'contact' | 'privacy'
type Errors = Partial<Record<Field | 'form', string>>

/** Short form for the /demo landing pages: business name and one way to answer. The other pages use DemoForm. */
export default function PreviewForm({ f, locale, types }: { f: PreviewContent['form']; locale: Locale; types: SiteContent['contact']['types'] }) {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  // The button stays off until this script runs: a native submit would put the fields in the URL, which analytics tools read.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  // State updates too late to stop two submits in the same moment, which would send two leads and two Lead events.
  const busy = useRef(false)
  const [type, setType] = useState('')
  const [pkg, setPkg] = useState('')

  // Links from the prices and sector pages pass ?package= and ?type=. Without ?type= nothing is selected.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const t = q.get('type')
    if (t && types.some(x => x.value === t)) setType(t)
    setPkg((q.get('package') ?? '').slice(0, 60))
  }, [types])

  const clear = (k: Field) => setErrors(e => (e[k] ? { ...e, [k]: undefined } : e))

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy.current) return
    const form = e.currentTarget
    const fd = new FormData(form)
    const get = (k: string) => String(fd.get(k) ?? '').trim()

    const found: Errors = {}
    if (!get('company')) found.company = f.errCompany
    if (!parseContact(get('contact'))) found.contact = f.errContact
    if (get('privacy') !== 'yes') found.privacy = LEGAL_UI[locale].checkbox.error
    setErrors(found)
    const first = (['company', 'contact', 'privacy'] as const).find(k => found[k])
    if (first) {
      const input = form.querySelector<HTMLInputElement>(`[name="${first}"]`)
      input?.focus({ preventScroll: true })
      // Centred, so the fixed header can't cover the label or the banner the message.
      input?.closest('label')?.scrollIntoView({ block: 'center' })
      return
    }

    busy.current = true
    setStatus('sending')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: 'preview',
          source: `${window.location.pathname}${pkg ? ` · ${pkg}` : ''}`,
          company: get('company'),
          contact: get('contact'),
          link: get('link'),
          industry: get('type'),
          message: pkg ? `Package: ${pkg}` : '',
          website_hp: get('website_hp'),
          demo: true,
          privacy: true,
        }),
      })
      if (res.status === 429) throw new Error('rate')
      if (!res.ok) throw new Error(String(res.status))
      setStatus('done')
      // The API also answers OK to honeypot submissions, so bots must be excluded here.
      if (!get('website_hp')) {
        trackLead()
        trackGaLead('demo')
      }
    } catch (err) {
      busy.current = false
      setErrors({ form: err instanceof Error && err.message === 'rate' ? f.errRate : f.errServer })
      setStatus('idle')
    }
  }

  if (status === 'done') return <FormDone eyebrow={f.doneEyebrow} title={f.doneTitle} body={f.doneBody} heading="h2" />

  const optional = <small>{f.optional}</small>
  const err = (k: Field) => (errors[k] ? <p id={`preview-${k}-err`} className="zv-field-err" role="alert">{errors[k]}</p> : null)
  const errProps = (k: Field) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `preview-${k}-err` : undefined, onChange: () => clear(k) })

  return (
    <form className="zv-form" onSubmit={onSubmit} noValidate aria-labelledby="preview-form-h">
      <h2 id="preview-form-h" className="zv-h3 zv-demo-form-title">{f.title}</h2>
      <label className="zv-field"><span>{f.company}</span><input name="company" autoComplete="organization" required maxLength={200} placeholder={f.companyPh} {...errProps('company')} /></label>
      {err('company')}
      <label className="zv-field"><span>{f.contact}</span><input name="contact" type="text" autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} required maxLength={200} placeholder={f.contactPh} {...errProps('contact')} /></label>
      {err('contact')}
      <label className="zv-field"><span>{f.link} {optional}</span><input name="link" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={500} placeholder={f.linkPh} aria-describedby="preview-link-help" /></label>
      <p id="preview-link-help" className="zv-demo-help">{f.linkHelp}</p>
      <fieldset className="zv-chips">
        <legend>{f.kind} {optional}</legend>
        {types.map(x => (
          <label key={x.value} className="zv-chip">
            <input type="radio" name="type" value={x.value} checked={type === x.value} onChange={() => setType(x.value)} />
            <span>{x.label}</span>
          </label>
        ))}
      </fieldset>
      <label className="zv-hp" aria-hidden="true">{f.honeypot}<input name="website_hp" tabIndex={-1} autoComplete="off" /></label>
      <div onChange={() => clear('privacy')}>
        <FormPrivacy locale={locale} id="preview-privacy" notice={f.notice} checkbox={f.checkbox} />
        {err('privacy')}
      </div>
      <div className="zv-form-foot">
        <small>{f.foot}</small>
        <button type="submit" className="zv-btn" disabled={!ready || status === 'sending'}>
          {status === 'sending' ? f.sending : f.send}
          <span className="zv-btn-ico"><Arrow /></span>
        </button>
      </div>
      {errors.form ? <p className="zv-form-err" role="alert">{errors.form}</p> : null}
    </form>
  )
}
