import type { FormNotice } from './legal'
import type { Locale } from './types'

/**
 * Copy for the free 24-hour demo offer on the home, sector and Málaga pages, and the bar on blog pages.
 * The /demo landing pages themselves have their own copy in preview.ts.
 */
export interface DemoContent {
  eyebrow: string
  title: [string, string]
  lede: string
  points: string[]
  /** For the home and area pages: a shorter intro without the points, and a shorter first layer. The rest is in the privacy policy (art. 11.2 LOPDGDD). */
  short: { lede: string; notice: FormNotice }
  /** Floating bar on blog pages. */
  bar: { text: string; sub: string; cta: string; ctaShort: string; close: string }
  form: {
    title: string
    kind: string
    name: string; namePh: string
    company: string; companyPh: string
    email: string; emailPh: string
    phone: string
    link: string; linkPh: string; linkHelp: string
    message: string; messagePh: string
    honeypot: string
    foot: string
    send: string; sending: string
    errFields: string
    errRate: string
    errServer: string
    doneEyebrow: string
    doneTitle: string
    doneBody: string
  }
}

const en: DemoContent = {
  eyebrow: 'Free demo in 24 hours',
  title: ['Your new website,', 'ready to see tomorrow.'],
  lede: 'Fill in the form and we build a working demo of your new website, with your name, your menu and your photos. You get a private link within 24 hours. Don’t like it? Don’t pay.',
  points: ['No payment up front', 'No card, no contract', 'Built for your place, not a template'],
  short: {
    lede: 'Built with your name, menu and photos. Don’t like it? Don’t pay.',
    notice: {
      lead: 'Chris Group TMI (Zevu)',
      body: 'is responsible for your data and uses it to prepare your demo or reply to you. You can access, correct or delete it, and use your other rights:',
      link: 'privacy policy',
    },
  },
  bar: { text: 'See your new website in 24 hours.', sub: 'Free demo. Don’t like it? Don’t pay.', cta: 'Get my free demo', ctaShort: 'Free demo', close: 'Close' },
  form: {
    title: 'Get my free demo',
    kind: 'What kind of place?',
    name: 'Your name', namePh: 'María García',
    company: 'Business name', companyPh: 'Bar La Esquina',
    email: 'Email', emailPh: 'hola@example.com',
    phone: 'Phone / WhatsApp',
    link: 'Website, Instagram or Google Maps', linkPh: 'instagram.com/barlaesquina',
    linkHelp: 'We use it for your name, menu and photos.',
    message: 'Anything we should know?', messagePh: 'We want online bookings, the menu changes every week…',
    honeypot: 'Leave empty',
    foot: 'Demo link within 24 hours, weekends included. No spam, ever.',
    send: 'Get my free demo', sending: 'Sending…',
    errFields: 'Please add your name, your business name, a valid email and a link to your place.',
    errRate: 'You’ve sent a few already. Please wait a few minutes, or email us directly.',
    errServer: 'Something went wrong on our side. Please try again, or email us directly.',
    doneEyebrow: 'Request received',
    doneTitle: 'Your demo is on its way.',
    doneBody: 'We’ll email you a private link within 24 hours. If we need anything else, we’ll ask.',
  },
}

const es: DemoContent = {
  eyebrow: 'Demo gratis en 24 horas',
  title: ['Tu nueva web,', 'lista para ver mañana.'],
  lede: 'Rellena el formulario y te hacemos una demo de tu nueva web, con tu nombre, tu carta y tus fotos. Recibes un enlace privado en 24 horas. ¿No te gusta? No pagas.',
  points: ['Sin pagar nada por adelantado', 'Sin tarjeta ni contrato', 'Hecha para tu local, no una plantilla'],
  short: {
    lede: 'Con tu nombre, tu carta y tus fotos. ¿No te gusta? No pagas.',
    notice: {
      lead: 'Chris Group TMI (Zevu)',
      body: 'es el responsable del tratamiento de tus datos y los usa para preparar tu demo o responderte. Puedes acceder a ellos, rectificarlos o suprimirlos, y ejercer tus demás derechos:',
      link: 'política de privacidad',
    },
  },
  bar: { text: 'Ve tu nueva web en 24 horas.', sub: 'Demo gratis. ¿No te gusta? No pagas.', cta: 'Quiero mi demo', ctaShort: 'Demo gratis', close: 'Cerrar' },
  form: {
    title: 'Quiero mi demo gratis',
    kind: '¿Qué tipo de local?',
    name: 'Tu nombre', namePh: 'María García',
    company: 'Nombre del local', companyPh: 'Bar La Esquina',
    email: 'Email', emailPh: 'hola@ejemplo.com',
    phone: 'Teléfono / WhatsApp',
    link: 'Web, Instagram o Google Maps', linkPh: 'instagram.com/barlaesquina',
    linkHelp: 'Lo usamos para tu nombre, carta y fotos.',
    message: '¿Algo que debamos saber?', messagePh: 'Queremos reservas online, la carta cambia cada semana…',
    honeypot: 'Dejar vacío',
    foot: 'Enlace a tu demo en 24 horas, también en fin de semana. Nada de spam.',
    send: 'Quiero mi demo gratis', sending: 'Enviando…',
    errFields: 'Añade tu nombre, el nombre del local, un email válido y un enlace a tu local.',
    errRate: 'Ya has enviado varios. Espera unos minutos o escríbenos directamente.',
    errServer: 'Algo ha fallado por nuestra parte. Inténtalo de nuevo o escríbenos directamente.',
    doneEyebrow: 'Solicitud recibida',
    doneTitle: 'Tu demo está en marcha.',
    doneBody: 'Te enviaremos un enlace privado por email en 24 horas. Si necesitamos algo más, te lo pediremos.',
  },
}

export const DEMO: Record<Locale, DemoContent> = { en, es }
export const demoPath = (locale: Locale) => (locale === 'es' ? '/es/demo' : '/demo')
