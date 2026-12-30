import { NextRequest, NextResponse } from 'next/server'
import { EMAIL_RE, parseContact, whatsAppNumber } from '@/lib/contact'
import { appendLead, type Lead } from '@/lib/leads'
import { adminEmail, emailLayout, escapeHtml, sendEmail } from '@/lib/email'
import { rateLimit } from '@/lib/rate-limit'
import { clientIp, hashId, sameOrigin } from '@/lib/request'
import { cameFrom, cleanUtm } from '@/lib/utm'

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max)

function notifyEmail(lead: Omit<Lead, 'id' | 'createdAt'>, demo: boolean) {
  const rows: [string, string][] = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Phone / WhatsApp', lead.phone],
    ['Business', lead.company],
    ['Type', lead.industry],
    ['Page', lead.source],
    ['Came from', cameFrom(lead.utm)],
  ]
  const table = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#4a4a47;font-size:13px;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:6px 0;font-size:15px">${escapeHtml(v)}</td></tr>`)
    .join('')
  const message = lead.message ? `<p style="margin:18px 0 0;padding:14px 16px;background:#ecece9;border-radius:6px;white-space:pre-wrap;line-height:1.55">${escapeHtml(lead.message)}</p>` : ''
  // Preview requests can come with a phone number only.
  const wa = lead.email ? null : whatsAppNumber(lead.phone)
  const reply = lead.email
    ? 'Reply to this email to answer them directly.'
    : `They left no email address, so answer by WhatsApp or phone: ${lead.phone}`
  const replyHtml = wa ? `${escapeHtml(reply)}<br><a href="https://wa.me/${wa}">Open WhatsApp chat</a>` : escapeHtml(reply)
  return {
    subject: `${demo ? 'Demo request (24h)' : 'New enquiry'}: ${lead.company || lead.name}${lead.industry ? ` (${lead.industry})` : ''}`,
    html: emailLayout(demo ? 'Demo request: due within 24 hours' : 'New enquiry', `<table style="border-collapse:collapse">${table}</table>${message}<p style="margin:22px 0 0;font-size:13px;color:#4a4a47">${replyHtml}</p>`),
    text: [...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), '', lead.message, ...(lead.email ? [] : ['', reply])].join('\n'),
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 })

  const limit = await rateLimit('lead-ip', hashId(clientIp(req)), 5, 10 * 60)
  if (!limit.ok) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots learn nothing.
  if (clean(body.website_hp, 200)) return NextResponse.json({ ok: true })

  // The /demo pages send one contact field, saved as email or phone, and no name. All other forms send name and email.
  const preview = body.form === 'preview'
  const contact = preview ? parseContact(clean(body.contact, 300)) : null
  const name = clean(body.name, 200)
  const email = preview ? (contact?.email ?? '') : clean(body.email, 200)
  const company = clean(body.company, 200)
  const link = preview ? clean(body.link, 500) : ''
  const valid = preview ? Boolean(company && contact) : Boolean(name && EMAIL_RE.test(email))
  // Every form has a required privacy-policy checkbox; the form only submits once it is ticked.
  if (!valid || body.privacy !== true) {
    return NextResponse.json({ error: 'invalid_fields' }, { status: 400 })
  }

  // Demo requests promise a demo within 24 hours, so they are flagged in the
  // email subject and in the stored source.
  const demo = body.demo === true
  const lead = {
    source: `${demo ? 'Demo request · ' : ''}${clean(body.source, 300)}`,
    company,
    industry: clean(body.industry, 60),
    runsAds: null,
    budget: '',
    satisfaction: null,
    name,
    email,
    phone: preview ? (contact?.phone ?? '') : clean(body.phone, 50),
    message: [clean(body.message, 4000), link ? `Link or town: ${link}` : ''].filter(Boolean).join('\n'),
    // Untrusted: invalid values are dropped and never reject the enquiry.
    utm: cleanUtm(body.utm),
  }

  // Store and email in parallel. The enquiry counts as received if either works,
  // so a database outage no longer loses enquiries (and vice versa).
  const mail = notifyEmail(lead, demo)
  const to = adminEmail()
  const [stored, emailed] = await Promise.all([
    appendLead(lead).then(
      () => true,
      err => {
        console.error('[leads] failed to store lead:', err)
        return false
      }
    ),
    to ? sendEmail({ to, replyTo: email || undefined, ...mail }) : Promise.resolve(false),
  ])

  if (!stored && !emailed) {
    return NextResponse.json({ error: 'delivery_failed' }, { status: 503 })
  }
  return NextResponse.json({ ok: true })
}
