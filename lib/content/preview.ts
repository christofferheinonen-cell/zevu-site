import type { ConceptKey, Locale } from './types'

/**
 * Copy for the /demo landing pages, where the ads lead. It says "preview", like the ads.
 * The offer on the other pages (home, sectors, blog bar) has its own copy in demo.ts.
 */
export interface PreviewContent {
  meta: { title: string; description: string }
  eyebrow: string
  title: [string, string]
  lede: string
  points: string[]
  place: string
  /** `label` must stay with every example: the venues are imaginary. */
  examples: { title: string; label: string; hero: ConceptKey; more: ConceptKey[] }
  stepsTitle: string
  steps: { title: string; body: string }[]
  guaranteeTitle: string
  guarantee: string
  /** "{price}" is replaced with the cheapest package price. */
  from: string
  /** WhatsApp option above the form. `message` is prefilled in the chat; the visitor completes and sends it. */
  whatsapp: { title: string; sub: string; cta: string; message: string }
  form: {
    title: string
    optional: string
    company: string; companyPh: string
    contact: string; contactPh: string
    link: string; linkPh: string; linkHelp: string
    kind: string
    honeypot: string
    /** Short first layer; the rest is in the privacy policy. Must name the controller, the purpose and the rights (art. 11.2 LOPDGDD). */
    notice: { lead: string; body: string; link: string }
    /** Only says it was read: the legal basis is the visitor's request, not consent. */
    checkbox: string
    foot: string
    send: string; sending: string
    errCompany: string
    errContact: string
    errRate: string
    errServer: string
    doneEyebrow: string
    doneTitle: string
    doneBody: string
  }
}

const en: PreviewContent = {
  meta: {
    title: 'Free website preview in 24 hours | Zevu',
    description: 'Tell us about your restaurant, bar or coffee shop and get a working preview of your new website within 24 hours. Don’t like it? Don’t pay.',
  },
  eyebrow: 'Free website preview in 24 hours',
  title: ['Your new website,', 'ready to see tomorrow.'],
  lede: 'Send us your place and we build a working preview of your new website, with your name, your menu and your photos. You get a private link within 24 hours. Don’t like it? Don’t pay.',
  points: ['No payment up front', 'No card, no contract', 'Built for your place, not a template'],
  place: 'From Málaga to Marbella, or wherever your door is.',
  examples: { title: 'More examples', label: 'Example designs for imaginary venues', hero: 'oleaje', more: ['nocturno', 'almendro'] },
  stepsTitle: 'How it works',
  steps: [
    { title: 'Tell us about your place', body: 'One minute. Send your website, Instagram or Google Maps so we have something to work from. Don’t have one? Your town is enough.' },
    { title: 'We build your preview', body: 'A real homepage with your name, menu, hours and photos, designed for your place. Not a mock-up.' },
    { title: 'You decide', body: 'You get a private link within 24 hours. Like it? We finish the site. Don’t? Walk away. No invoice, no hard feelings.' },
  ],
  guaranteeTitle: 'The deal',
  guarantee: 'You pay nothing to see your preview. If you don’t like it, you don’t pay, and we delete it.',
  from: 'If you go ahead, packages start at {price}.',
  whatsapp: {
    title: 'Prefer WhatsApp?',
    sub: 'The message is already written. Or use the form below.',
    cta: 'Ask on WhatsApp',
    message: 'Hi Zevu! I’d like a free preview of my new website.\n\nBusiness name: \nWebsite, Instagram or Google Maps: ',
  },
  form: {
    title: 'Get my free preview',
    optional: 'Optional',
    company: 'Business name', companyPh: 'Bar La Esquina',
    contact: 'WhatsApp or email', contactPh: '+34 … or hola@example.com',
    link: 'Website, Instagram or Google Maps', linkPh: 'instagram.com/barlaesquina',
    linkHelp: 'Don’t have one? Just write your town.',
    kind: 'What kind of place?',
    honeypot: 'Leave empty',
    notice: {
      lead: 'Chris Group TMI (Zevu)',
      body: 'is responsible for your data and uses it for your preview. You can access, correct or delete it, and use your other rights:',
      link: 'privacy policy',
    },
    checkbox: 'I have read the ',
    foot: 'Preview link within 24 hours, weekends included. No spam, ever.',
    send: 'Get my free preview', sending: 'Sending…',
    errCompany: 'Please add your business name.',
    errContact: 'Please add a valid email or a phone number, like +34 600 000 000.',
    errRate: 'You’ve sent a few already. Please wait a few minutes, or email us directly.',
    errServer: 'Something went wrong on our side. Please try again, or email us directly.',
    doneEyebrow: 'Request received',
    doneTitle: 'Thanks! You’ll get your free website preview within 24 hours.',
    doneBody: 'We’ll send a private link to the WhatsApp or email you gave us. If we need anything else, we’ll ask.',
  },
}

const es: PreviewContent = {
  meta: {
    title: 'Vista previa gratis de tu web en 24 horas | Zevu',
    description: 'Cuéntanos cómo es tu restaurante, bar o cafetería y recibe una vista previa de tu nueva web en 24 horas. ¿No te gusta? No pagas.',
  },
  eyebrow: 'Vista previa gratis en 24 horas',
  title: ['Tu nueva web,', 'lista para ver mañana.'],
  lede: 'Dinos cuál es tu local y te hacemos una vista previa real de tu nueva web, con tu nombre, tu carta y tus fotos. Recibes un enlace privado en 24 horas. ¿No te gusta? No pagas.',
  points: ['Sin pagar nada por adelantado', 'Sin tarjeta ni contrato', 'Hecha para tu local, no una plantilla'],
  place: 'De Málaga a Marbella, o donde esté tu puerta.',
  examples: { title: 'Más ejemplos', label: 'Diseños de ejemplo para locales imaginarios', hero: 'oleaje', more: ['nocturno', 'almendro'] },
  stepsTitle: 'Cómo funciona',
  steps: [
    { title: 'Cuéntanos cómo es tu local', body: 'Un minuto. Envíanos tu web, Instagram o Google Maps para tener algo con lo que trabajar. ¿No tienes? Nos basta con tu localidad.' },
    { title: 'Hacemos tu vista previa', body: 'Una página de inicio real con tu nombre, carta, horario y fotos, diseñada para tu local. No un boceto.' },
    { title: 'Tú decides', body: 'Recibes un enlace privado en 24 horas. ¿Te gusta? Terminamos la web. ¿No? Sin factura y sin compromiso.' },
  ],
  guaranteeTitle: 'El trato',
  guarantee: 'Ver tu vista previa no cuesta nada. Si no te gusta, no pagas y la borramos.',
  from: 'Si seguimos adelante, los paquetes empiezan en {price}.',
  whatsapp: {
    title: '¿Prefieres WhatsApp?',
    sub: 'El mensaje ya está escrito. O usa el formulario de abajo.',
    cta: 'Pídela por WhatsApp',
    message: '¡Hola, Zevu! Quiero una vista previa gratis de mi nueva web.\n\nNombre del local: \nWeb, Instagram o Google Maps: ',
  },
  form: {
    title: 'Quiero mi vista previa gratis',
    optional: 'Opcional',
    company: 'Nombre del local', companyPh: 'Bar La Esquina',
    contact: 'WhatsApp o email', contactPh: '+34 … o hola@ejemplo.com',
    link: 'Web, Instagram o Google Maps', linkPh: 'instagram.com/barlaesquina',
    linkHelp: '¿No tienes? Escribe solo tu localidad.',
    kind: '¿Qué tipo de local?',
    honeypot: 'Dejar vacío',
    notice: {
      lead: 'Responsable:',
      body: 'Chris Group TMI (Zevu). Finalidad: tu vista previa. Derechos: acceso, rectificación, supresión y otros:',
      link: 'política de privacidad',
    },
    checkbox: 'He leído la ',
    foot: 'Enlace a tu vista previa en 24 horas, también en fin de semana. Nada de spam.',
    send: 'Quiero mi vista previa gratis', sending: 'Enviando…',
    errCompany: 'Escribe el nombre del local.',
    errContact: 'Escribe un email válido o un teléfono, por ejemplo +34 600 000 000.',
    errRate: 'Ya has enviado varios. Espera unos minutos o escríbenos directamente.',
    errServer: 'Algo ha fallado por nuestra parte. Inténtalo de nuevo o escríbenos directamente.',
    doneEyebrow: 'Solicitud recibida',
    doneTitle: '¡Gracias! Recibirás la vista previa de tu web en menos de 24 horas.',
    doneBody: 'Te enviaremos un enlace privado al WhatsApp o email que nos has dado. Si necesitamos algo más, te lo pediremos.',
  },
}

export const PREVIEW: Record<Locale, PreviewContent> = { en, es }
