'use client'
import { useEffect, useRef, useState } from 'react'
import type { Locale, SiteContent } from '@/lib/content'
import { LEGAL_UI } from '@/lib/content/legal'
import FormPrivacy from '@/components/site/FormPrivacy'
import type { DemoContent } from '@/lib/content/demo'
import { Arrow } from '@/components/site/Icons'
import { trackGaLead } from '@/lib/ga'
import { trackLead } from '@/lib/meta-pixel'

type Status = 'idle' | 'sending' | 'done' | 'error'

export default function DemoForm({ f, locale, types, defaultType, headingId = 'demo-form-h' }: { f: DemoContent['form']; locale: Locale; types: SiteContent['contact']['types']; defaultType?: string; headingId?: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  // The button stays off until this script runs: a native submit would put the fields in the URL, which analytics tools read.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  // Make sure the message is seen, also when submitting with Enter from a field further up.
  const errorRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (status === 'error') errorRef.current?.scrollIntoView({ block: 'nearest' })
  }, [status, error])
  const [type, setType] = useState(types.some(t => t.value === defaultType) ? defaultType! : types[0].value)
  const [pkg, setPkg] = useState('')

  // Links from the prices and sector pages pass ?package= and ?type=.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const t = q.get('type')
    if (t && types.some(x => x.value === t)) setType(t)
    setPkg((q.get('package') ?? '').slice(0, 60))
  }, [types])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const get = (k: string) => String(fd.get(k) ?? '').trim()
    const name = get('name')
    const email = get('email')
    const company = get('company')
    const link = get('link')
    if (!name || !company || !link || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError(f.errFields)
      setStatus('error')
      return
    }
    if (get('privacy') !== 'yes') {
      setError(LEGAL_UI[locale].checkbox.error)
      setStatus('error')
      return
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: `${window.location.pathname}${pkg ? ` · ${pkg}` : ''}`,
          name,
          email,
          phone: get('phone'),
          company,
          industry: get('type'),
          message: [pkg ? `Package: ${pkg}` : '', `Link: ${link}`, get('message')].filter(Boolean).join('\n'),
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
      setError(err instanceof Error && err.message === 'rate' ? f.errRate : f.errServer)
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="zv-form" role="status">
        <div className="zv-form-done">
          <span className="zv-eyebrow">{f.doneEyebrow}</span>
          <h2 className="zv-h3">{f.doneTitle}</h2>
          <p>{f.doneBody}</p>
        </div>
      </div>
    )
  }

  return (
    <form className="zv-form" onSubmit={onSubmit} noValidate aria-labelledby={headingId}>
      <h2 id={headingId} className="zv-h3 zv-demo-form-title">{f.title}</h2>
      <fieldset className="zv-chips">
        <legend>{f.kind}</legend>
        {types.map(x => (
          <label key={x.value} className="zv-chip">
            <input type="radio" name="type" value={x.value} checked={type === x.value} onChange={() => setType(x.value)} />
            <span>{x.label}</span>
          </label>
        ))}
      </fieldset>
      <div className="zv-form-row">
        <label className="zv-field"><span>{f.name}</span><input name="name" autoComplete="name" required placeholder={f.namePh} /></label>
        <label className="zv-field"><span>{f.company}</span><input name="company" autoComplete="organization" required placeholder={f.companyPh} /></label>
      </div>
      <div className="zv-form-row">
        <label className="zv-field"><span>{f.email}</span><input name="email" type="email" autoComplete="email" required placeholder={f.emailPh} /></label>
        <label className="zv-field"><span>{f.phone}</span><input name="phone" type="tel" autoComplete="tel" placeholder="+34 …" /></label>
      </div>
      <label className="zv-field">
        <span>{f.link}</span>
        <input name="link" required placeholder={f.linkPh} aria-describedby={`${headingId}-help`} />
      </label>
      <p id={`${headingId}-help`} className="zv-demo-help">{f.linkHelp}</p>
      <label className="zv-field"><span>{f.message}</span><textarea name="message" rows={3} placeholder={f.messagePh} /></label>
      <label className="zv-hp" aria-hidden="true">{f.honeypot}<input name="website_hp" tabIndex={-1} autoComplete="off" /></label>
      <FormPrivacy locale={locale} id={`${headingId}-privacy`} />
      <div className="zv-form-foot">
        <small>{f.foot}</small>
        <button type="submit" className="zv-btn" disabled={!ready || status === 'sending'}>
          {status === 'sending' ? f.sending : f.send}
          <span className="zv-btn-ico"><Arrow /></span>
        </button>
      </div>
      {status === 'error' && error ? <p ref={errorRef} className="zv-form-err" role="alert">{error}</p> : null}
    </form>
  )
}
