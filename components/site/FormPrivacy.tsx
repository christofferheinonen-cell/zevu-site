import Link from 'next/link'
import { LEGAL_UI, legalPath } from '@/lib/content/legal'
import type { Locale } from '@/lib/content'

/**
 * First-layer data protection notice plus the required, unchecked privacy
 * checkbox. Placed above the submit button of every form. The form checks
 * the box itself (forms use noValidate), and /api/leads rejects requests
 * without `privacy: true`. `notice` replaces the standard text with a shorter first layer, `checkbox` the words before the policy link.
 */
export default function FormPrivacy({ locale, id, notice, checkbox }: { locale: Locale; id: string; notice?: { lead: string; body: string; link: string }; checkbox?: string }) {
  const t = LEGAL_UI[locale]
  const n = notice ?? t.formNotice
  const href = legalPath(locale, 'privacy')
  return (
    <div className="zv-form-legal">
      <p id={`${id}-notice`}>
        <b>{n.lead}</b> {n.body}{' '}
        <Link href={href} target="_blank">{n.link}</Link>.
      </p>
      <label className="zv-check">
        <input type="checkbox" name="privacy" value="yes" required aria-describedby={`${id}-notice`} />
        <span>
          {checkbox ?? t.checkbox.before}
          <Link href={href} target="_blank">{t.checkbox.link}</Link>
          {t.checkbox.after}
        </span>
      </label>
    </div>
  )
}
