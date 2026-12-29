import CookieConsent from '@/components/site/CookieConsent'
import SiteNav from '@/components/site/SiteNav'
import Footer from '@/components/site/Footer'
import Reveal from '@/components/site/Reveal'
import JsonLd from '@/components/JsonLd'
import { getContent, pathFor, type Locale } from '@/lib/content'
import { CASES, WORK_PATHS, WORK_UI, casePath } from '@/lib/content/work'
import { SITE_URL, SITE_NAME, CONTACT_EMAIL, GA_MEASUREMENT_ID, META_PIXEL_ID, OWNER, absoluteUrl } from '@/lib/seo'
import { BUSINESS_DESCRIPTION, BUSINESS_ID, PROFILES } from '@/lib/business'
import '@/app/site.css'
import '@/app/prose.css'

/** Everything around a page. Takes its fonts from SiteShell or LightShell, because importing a font here would preload it on every page. */
export default function ShellFrame({ locale, fonts, children }: { locale: Locale; fonts: string; children: React.ReactNode }) {
  const c = getContent(locale)
  const home = pathFor(locale, 'home')

  const organizationLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl('/icon'),
    image: absoluteUrl('/opengraph-image'),
    email: CONTACT_EMAIL,
    telephone: '+358505700752',
    legalName: OWNER.name,
    description: BUSINESS_DESCRIPTION[locale],
    sameAs: PROFILES,
    areaServed: { '@type': 'Country', name: 'Spain' },
    serviceType: 'Website design and development',
    audience: c.sectors.map(s => ({ '@type': 'BusinessAudience', name: s.label })),
  }
  const websiteLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl(home), inLanguage: c.htmlLang }

  return (
    <div className={`zv ${fonts}`} lang={c.htmlLang}>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.classList.add('js');document.documentElement.lang=${JSON.stringify(c.htmlLang)};`,
        }}
      />
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <a href="#main" className="zv-skip">{c.nav.skip}</a>
      <SiteNav
        locale={locale}
        work={{ href: WORK_PATHS[locale], label: WORK_UI[locale].nav }}
        overPhoto={CASES.map(x => casePath(locale, x.slug))}
      />
      <main id="main">{children}</main>
      <Footer c={c} />
      <Reveal />
      {GA_MEASUREMENT_ID || META_PIXEL_ID ? <CookieConsent locale={locale} gaId={GA_MEASUREMENT_ID} pixelId={META_PIXEL_ID} /> : null}
    </div>
  )
}
