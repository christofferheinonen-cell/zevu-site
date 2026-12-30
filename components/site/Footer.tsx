import Link from 'next/link'
import Clock from './Clock'
import { CookieSettingsButton } from './CookieConsent'
import { WhatsAppLink } from './WhatsApp'
import { CONTACT_EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from '@/lib/seo'
import { PATH_PAIRS, pathFor, type SiteContent } from '@/lib/content'
import { WORK_PATHS, WORK_UI } from '@/lib/content/work'
import { AREAS, AREA_UI } from '@/lib/content/areas'
import { LEGAL_UI, legalPath } from '@/lib/content/legal'

export default function Footer({ c }: { c: SiteContent }) {
  const year = new Date().getFullYear()
  const home = pathFor(c.locale, 'home')
  const anchor = (id: string) => `${home === '/' ? '' : home}/#${id}`
  const l = LEGAL_UI[c.locale].footer
  return (
    <footer className="zv-foot">
      <div className="zv-wrap">
        <div className="zv-foot-grid">
          <div>
            <p className="zv-foot-tag">
              {c.footer.tag[0]} {c.footer.tag[1]} {c.footer.tag[2]}
            </p>
          </div>
          <div>
            <h4>{c.footer.whoFor}</h4>
            <ul>
              {c.sectors.map(s => (
                <li key={s.key}><Link href={pathFor(c.locale, s.key)}>{s.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{AREA_UI[c.locale].footer}</h4>
            <ul>
              {AREAS.map(a => (
                <li key={a.key}><Link href={a.content[c.locale].path}>{a.content[c.locale].crumb}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{c.footer.studio}</h4>
            <ul>
              <li><Link href={WORK_PATHS[c.locale]}>{WORK_UI[c.locale].nav}</Link></li>
              <li><Link href={anchor('prices')}>{c.nav.links.prices}</Link></li>
              <li><Link href={anchor('process')}>{c.footer.process}</Link></li>
              <li><Link href={pathFor(c.locale, 'blog')}>{c.blog.nav}</Link></li>
              <li><Link href={pathFor(c.locale, 'contact')}>{c.nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{c.footer.sayHi}</h4>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              {WHATSAPP_NUMBER ? (
                <li><WhatsAppLink>{c.footer.whatsapp} {PHONE_DISPLAY}</WhatsAppLink></li>
              ) : null}
              <li style={{ marginTop: 14 }}><Clock label={c.footer.localTime} /></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="zv-foot-mark" aria-hidden="true">zevu<i>.</i></div>
      <div className="zv-wrap">
        <div className="zv-foot-base">
          <span>{c.footer.rights(year)}</span>
          <nav className="zv-foot-legal" aria-label={l.title}>
            <Link href={legalPath(c.locale, 'legal-notice')}>{l.notice}</Link>
            <Link href={legalPath(c.locale, 'privacy')}>{l.privacy}</Link>
            <Link href={legalPath(c.locale, 'cookies')}>{l.cookies}</Link>
            <CookieSettingsButton label={l.settings} />
          </nav>
          <span className="zv-foot-lang">
            {c.locale === 'en'
              ? <><span>English</span> · <Link href={PATH_PAIRS[0][1]} hrefLang="es" lang="es">Español</Link></>
              : <><Link href={PATH_PAIRS[0][0]} hrefLang="en" lang="en">English</Link> · <span>Español</span></>}
          </span>
        </div>
      </div>
    </footer>
  )
}
