import type { Locale } from './types'

export type LegalPage = 'legal-notice' | 'privacy' | 'cookies'
export const LEGAL_PAGES: LegalPage[] = ['legal-notice', 'privacy', 'cookies']

const PATHS: Record<LegalPage, Record<Locale, string>> = {
  'legal-notice': { en: '/legal-notice', es: '/es/aviso-legal' },
  privacy: { en: '/privacy', es: '/es/privacidad' },
  cookies: { en: '/cookies', es: '/es/cookies' },
}

export const legalPath = (locale: Locale, page: LegalPage) => PATHS[page][locale]
export const legalAlternates = (page: LegalPage) => ({ en: PATHS[page].en, es: PATHS[page].es })
/** [en, es] pairs for the language switcher. */
export const LEGAL_PATH_PAIRS: [string, string][] = LEGAL_PAGES.map(p => [PATHS[p].en, PATHS[p].es])

/** Shown on every legal page. Update whenever a policy changes. */
export const LEGAL_UPDATED = '2026-12-27'

/** Name of the localStorage item that remembers the cookie choice. */
export const CONSENT_KEY = 'zv-consent'
/** How long a cookie choice is kept before the banner asks again. */
export const CONSENT_MONTHS = 12

interface BannerOption { name: string; body: string }

export interface LegalUi {
  footer: { title: string; notice: string; privacy: string; cookies: string; settings: string }
  pages: Record<LegalPage, { title: string; metaTitle: string; metaDescription: string; lede: string }>
  updated: string
  eyebrow: string
  /** First-layer notice above every form submit button. */
  formNotice: { lead: string; body: string; link: string }
  checkbox: { before: string; link: string; after: string; error: string }
  banner: { label: string; title: string; body: string; policy: string; accept: string; essentials: string; choose: string; save: string; necessary: BannerOption; analytics: BannerOption; marketing: BannerOption }
}

export const LEGAL_UI: Record<Locale, LegalUi> = {
  en: {
    footer: { title: 'Legal', notice: 'Legal notice', privacy: 'Privacy', cookies: 'Cookies', settings: 'Cookie settings' },
    pages: {
      'legal-notice': {
        title: 'Legal notice',
        metaTitle: 'Legal notice | Zevu',
        metaDescription: 'Who runs zevu.cc: Chris Group TMI, Finnish Business ID 3339449-9. Contact details, intellectual property, liability and applicable law.',
        lede: 'Who is behind this website, how to reach us and the terms for using it.',
      },
      privacy: {
        title: 'Privacy policy',
        metaTitle: 'Privacy policy | Zevu',
        metaDescription: 'How Zevu (Chris Group TMI) handles the data you send through the demo and contact forms, who processes it, how long we keep it and your rights.',
        lede: 'What we collect when you ask for a demo or get in touch, why, who helps us process it, how long we keep it and how to use your rights.',
      },
      cookies: {
        title: 'Cookie policy',
        metaTitle: 'Cookie policy | Zevu',
        metaDescription: 'The cookies and browser storage zevu.cc uses, what each one does, how long it lasts and how to change your choice.',
        lede: 'Every cookie and storage item this website uses, and how to change your choice at any time.',
      },
    },
    updated: 'Last updated',
    eyebrow: 'Legal',
    formNotice: {
      lead: 'Data protection.',
      body: 'Chris Group TMI (Zevu) is responsible for your data. We use it to prepare your demo or reply to your enquiry, at your request, before any contract (GDPR Art. 6.1.b). Our hosting, database and email providers process it on our behalf. You can access, correct or delete your data and use your other rights by writing to hey@zevu.cc.',
      link: 'Full privacy policy',
    },
    checkbox: { before: 'I have read and accept the ', link: 'privacy policy', after: '.', error: 'Please confirm you have read the privacy policy.' },
    banner: {
      label: 'Cookie choice',
      title: 'Cookies',
      body: 'With your permission, we use Google Analytics cookies to count visits, and Meta (Facebook and Instagram) cookies to measure and improve our ads. Meta can also use this data to personalise the ads you see. Cookies are only set if you accept. The site works the same either way.',
      policy: 'Cookie policy',
      accept: 'Accept all',
      essentials: 'Essentials only',
      choose: 'Choose individually',
      save: 'Save my choice',
      necessary: { name: 'Essential.', body: 'Remembers your choices. Always on.' },
      analytics: { name: 'Analytics (Google).', body: 'Counts visits and shows us which pages are useful.' },
      marketing: { name: 'Marketing (Meta).', body: 'Tells us and Meta which ads lead to visits and preview requests, so we can improve our ads. Meta can also use this to personalise the ads you see.' },
    },
  },
  es: {
    footer: { title: 'Legal', notice: 'Aviso legal', privacy: 'Privacidad', cookies: 'Cookies', settings: 'Configurar cookies' },
    pages: {
      'legal-notice': {
        title: 'Aviso legal',
        metaTitle: 'Aviso legal | Zevu',
        metaDescription: 'Titular de zevu.cc: Chris Group TMI, número de identificación empresarial finlandés (Y-tunnus) 3339449-9. Datos de contacto, propiedad intelectual, responsabilidad y legislación aplicable.',
        lede: 'Quién está detrás de esta web, cómo contactar con nosotros y las condiciones de uso.',
      },
      privacy: {
        title: 'Política de privacidad',
        metaTitle: 'Política de privacidad | Zevu',
        metaDescription: 'Cómo trata Zevu (Chris Group TMI) los datos que envías por los formularios de demo y contacto, quién los trata, cuánto tiempo los conservamos y tus derechos.',
        lede: 'Qué datos recogemos cuando pides una demo o nos escribes, para qué, quién nos ayuda a tratarlos, cuánto tiempo los conservamos y cómo ejercer tus derechos.',
      },
      cookies: {
        title: 'Política de cookies',
        metaTitle: 'Política de cookies | Zevu',
        metaDescription: 'Las cookies y el almacenamiento del navegador que usa zevu.cc, para qué sirve cada uno, cuánto dura y cómo cambiar tu elección.',
        lede: 'Todas las cookies y elementos de almacenamiento que usa esta web, y cómo cambiar tu elección en cualquier momento.',
      },
    },
    updated: 'Última actualización',
    eyebrow: 'Legal',
    formNotice: {
      lead: 'Protección de datos.',
      body: 'Responsable: Chris Group TMI (Zevu). Finalidad: preparar tu demo o responder a tu consulta. Legitimación: aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD). Destinatarios: nuestros proveedores de alojamiento, base de datos y correo, como encargados del tratamiento. Derechos: acceso, rectificación, supresión y demás derechos escribiendo a hey@zevu.cc.',
      link: 'Información adicional en la política de privacidad',
    },
    checkbox: { before: 'He leído y acepto la ', link: 'política de privacidad', after: '.', error: 'Confirma que has leído la política de privacidad.' },
    banner: {
      label: 'Elección de cookies',
      title: 'Cookies',
      body: 'Con tu permiso, usamos cookies de Google Analytics para contar las visitas y cookies de Meta (Facebook e Instagram) para medir y mejorar nuestros anuncios. Meta también puede usar estos datos para personalizar los anuncios que ves. Las cookies solo se instalan si las aceptas. La web funciona igual en ambos casos.',
      policy: 'Política de cookies',
      accept: 'Aceptar todo',
      essentials: 'Solo esenciales',
      choose: 'Elegir una a una',
      save: 'Guardar mi elección',
      necessary: { name: 'Esenciales.', body: 'Recuerdan tus elecciones. Siempre activas.' },
      analytics: { name: 'Análisis (Google).', body: 'Cuentan las visitas y nos indican qué páginas resultan útiles.' },
      marketing: { name: 'Marketing (Meta).', body: 'Nos indican a nosotros y a Meta qué anuncios generan visitas y solicitudes de demo, para mejorar nuestros anuncios. Meta también puede usarlo para personalizar los anuncios que ves.' },
    },
  },
}
