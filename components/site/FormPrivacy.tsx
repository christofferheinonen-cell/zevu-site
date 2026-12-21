import Link from 'next/link'
import { LEGAL_UI, legalPath } from '@/lib/content/legal'
import type { Locale } from '@/lib/content'

/**
 * First-layer data protection notice plus the required, unchecked privacy
 * checkbox. Placed above the submit button of every form. The form checks
 * the box itself (forms use noValidate), and /api/leads rejects requests
 * without `privacy: true`.
 */
export default function FormPrivacy({ locale, id }: { locale: Locale; id: string }) {
  const t = LEGAL_UI[locale]
  const href = legalPath(locale, 'privacy')
  return (
    <div className="zv-form-legal">
      <p id={`${id}-notice`}>
        <b>{t.formNotice.lead}</b> {t.formNotice.body}{' '}
        <Link href={href} target="_blank">{t.formNotice.link}</Link>.
      </p>
      <label className="zv-check">
        <input type="checkbox" name="privacy" value="yes" required aria-describedby={`${id}-notice`} />
        <span>
          {t.checkbox.before}
          <Link href={href} target="_blank">{t.checkbox.link}</Link>
          {t.checkbox.after}
        </span>
      </label>
    </div>
  )
}
