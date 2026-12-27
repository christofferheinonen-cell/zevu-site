import type { Locale } from './types'

/** Copy for the standalone /demo landing page (free 24-hour demo offer). */
export interface DemoContent {
  meta: { title: string; description: string }
  home: string
  langLabel: string
  eyebrow: string
  title: [string, string]
  lede: string
  points: string[]
  stepsTitle: string
  steps: { title: string; body: string }[]
  guaranteeTitle: string
  guarantee: string
  /** "{price}" is replaced with the cheapest package price. */
  from: string
  /** Floating bar on blog pages. */
  bar: { text: string; sub: string; cta: string; ctaShort: string; close: string }
  /** WhatsApp option above the form. `message` is prefilled in the chat; the visitor completes and sends it. */
  whatsapp: { title: string; sub: string; cta: string; message: string }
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
  meta: {
    title: 'See your new website in 24 hours, free | Zevu',
    description: 'Tell us about your restaurant, bar or coffee shop and get a working demo of your new website within 24 hours. Don’t like it? Don’t pay.',
  },
  home: 'Zevu home',
  langLabel: 'Language',
  eyebrow: 'Free demo in 24 hours',
  title: ['Your new website,', 'ready to see tomorrow.'],
  lede: 'Fill in the form and we build a working demo of your new website, with your name, your menu and your photos. You get a private link within 24 hours. Don’t like it? Don’t pay.',
  points: ['No payment up front', 'No card, no contract', 'Built for your place, not a template'],
  stepsTitle: 'How it works',
  steps: [
    { title: 'Tell us about your place', body: 'Two minutes. Send a link to your current website, Instagram or Google Maps so we have something to work from.' },
    { title: 'We build your demo', body: 'A real homepage with your name, menu, hours and photos, designed for your place. Not a mock-up.' },
    { title: 'You decide', body: 'You get a private link within 24 hours. Like it? We finish the site. Don’t? Walk away. No invoice, no hard feelings.' },
  ],
  guaranteeTitle: 'The deal',
  guarantee: 'You pay nothing to see your demo. If you don’t like it, you don’t pay, and we delete it.',
  from: 'If you go ahead, packages start at {price}.',
  bar: { text: 'See your new website in 24 hours.', sub: 'Free demo. Don’t like it? Don’t pay.', cta: 'Get my free demo', ctaShort: 'Free demo', close: 'Close' },
  whatsapp: {
    title: 'Prefer WhatsApp?',
    sub: 'The message is already written. Or use the form below.',
    cta: 'Ask on WhatsApp',
    message: 'Hi Zevu! I’d like a free demo of my new website.\n\nBusiness name: \nWebsite, Instagram or Google Maps: ',
  },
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
  meta: {
    title: 'Tu nueva web en 24 horas, gratis | Zevu',
    description: 'Cuéntanos cómo es tu restaurante, bar o cafetería y recibe una demo de tu nueva web en 24 horas. ¿No te gusta? No pagas.',
  },
  home: 'Inicio de Zevu',
  langLabel: 'Idioma',
  eyebrow: 'Demo gratis en 24 horas',
  title: ['Tu nueva web,', 'lista para ver mañana.'],
  lede: 'Rellena el formulario y te hacemos una demo de tu nueva web, con tu nombre, tu carta y tus fotos. Recibes un enlace privado en 24 horas. ¿No te gusta? No pagas.',
  points: ['Sin pagar nada por adelantado', 'Sin tarjeta ni contrato', 'Hecha para tu local, no una plantilla'],
  stepsTitle: 'Cómo funciona',
  steps: [
    { title: 'Cuéntanos cómo es tu local', body: 'Dos minutos. Envíanos el enlace a tu web actual, Instagram o Google Maps para tener algo con lo que trabajar.' },
    { title: 'Hacemos tu demo', body: 'Una página de inicio real con tu nombre, carta, horario y fotos, diseñada para tu local. No un boceto.' },
    { title: 'Tú decides', body: 'Recibes un enlace privado en 24 horas. ¿Te gusta? Terminamos la web. ¿No? Sin factura y sin compromiso.' },
  ],
  guaranteeTitle: 'El trato',
  guarantee: 'Ver tu demo no cuesta nada. Si no te gusta, no pagas y la borramos.',
  from: 'Si seguimos adelante, los paquetes empiezan en {price}.',
  bar: { text: 'Ve tu nueva web en 24 horas.', sub: 'Demo gratis. ¿No te gusta? No pagas.', cta: 'Quiero mi demo', ctaShort: 'Demo gratis', close: 'Cerrar' },
  whatsapp: {
    title: '¿Prefieres WhatsApp?',
    sub: 'El mensaje ya está escrito. O usa el formulario de abajo.',
    cta: 'Pídela por WhatsApp',
    message: '¡Hola, Zevu! Quiero una demo gratis de mi nueva web.\n\nNombre del local: \nWeb, Instagram o Google Maps: ',
  },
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
