import { getContent } from './index'
import type { ConceptKey, Locale, QA } from './types'

/**
 * Copy for the Málaga page. Prices come from the pricing section so they can't
 * drift apart. Never claim an office, clients, reviews or results in Málaga.
 */
export interface MalagaContent {
  path: string
  metaTitle: string
  metaDescription: string
  crumb: string
  /** Link to this page from the restaurants page. */
  link: { before: string; text: string }
  headline: [string, string]
  intro: string
  heroConcept: ConceptKey
  local: { eyebrow: string; title: [string, string]; lede: string; items: { title: string; body: string }[] }
  included: { title: [string, string]; items: string[] }
  concepts: { eyebrow: string; title: [string, string]; lede: string; keys: ConceptKey[] }
  faqs: QA[]
}

export const MALAGA_PATHS: Record<Locale, string> = {
  en: '/restaurant-website-design-malaga',
  es: '/es/diseno-web-restaurantes-malaga',
}

const prices = (locale: Locale) => getContent(locale).menu.items.map(i => i.price.replace(/\s*\+$/, ''))

function en(): MalagaContent {
  const [tapa, menu, custom] = prices('en')
  return {
    path: MALAGA_PATHS.en,
    metaTitle: 'Restaurant Website Design in Málaga | Zevu',
    metaDescription: `Website design for restaurants, bars and cafés in Málaga. Menu in Spanish and English, a booking or WhatsApp button, from ${tapa} + IVA. Free demo in 24 hours.`,
    crumb: 'Málaga',
    link: { before: 'Is your place in Málaga? Read about', text: 'restaurant website design in Málaga' },
    headline: ['Restaurant website', 'design in Málaga.'],
    intro: `Zevu designs and builds websites for restaurants, bars and cafés in Málaga, in Spanish and English. Prices start at ${tapa} + IVA for a one-page site with your menu, hours, location and a booking or WhatsApp button. Tell us about your place and you get a free demo within 24 hours, before you pay anything.`,
    heroConcept: 'olaola',
    local: {
      eyebrow: 'In Málaga',
      title: ['What a website here', 'has to get right.'],
      lede: 'The same city has cruise passengers at lunch, neighbours on a Sunday and quiet weeks in winter. Your website has to work for all of them.',
      items: [
        { title: 'Neighbours and visitors', body: 'In the centre, one table can go to a couple off a cruise ship on Tuesday and a family from Huelin on Sunday. The couple wants to know what you serve and where you are. The family wants to know if the kitchen is still open and whether you can seat eight. Your homepage has to answer both.' },
        { title: 'A menu that explains itself', body: 'Espetos, gazpachuelo, porra antequerana. Locals need no help with those. Visitors do, so the English menu keeps the Spanish name and adds a line about what arrives at the table. The same goes for coffee: “nube” and “sombra” mean nothing to someone who landed this morning.' },
        { title: 'Chosen on a phone, on foot', body: 'Between Calle Larios and Muelle Uno, or along the seafront in Pedregalejo, there is always another place a few steps further on. People compare on their phone as they walk. Your menu, prices and today’s hours have to open quickly on mobile data, with directions one tap away.' },
        { title: 'Hours that follow the calendar', body: 'Semana Santa, the August Feria, a week off in January: each one changes when you open. If your website and Google disagree, someone walks to a closed door. We set both up with the same hours, and with the care plan you send us a change and we update your site.' },
        { title: 'The quieter months', body: 'In January and February there are fewer visitors, and the week depends on people who live here. That is when it helps to have the menú del día, the Thursday event or a clear way to ask about a group dinner on the first screen.' },
        { title: 'Easy to find, centre or beach', body: '“Near Plaza de la Merced” is enough for a local. A visitor needs the street, a landmark, and to know whether you are in the centre or out in El Palo. We add a map, and write the address exactly as it appears on your Google listing.' },
      ],
    },
    included: {
      title: ['What’s', 'included.'],
      items: [
        'A design made for your place. We don’t use templates.',
        'Your menu as a web page, in Spanish and English.',
        'A booking or WhatsApp button, always within reach.',
        'Hours, map and address that match your Google listing.',
        'Your Google Business Profile, set up with the site.',
        'A domain, content and website that belong to you.',
      ],
    },
    concepts: {
      eyebrow: 'Concepts',
      title: ['Imaginary venues,', 'real designs.'],
      lede: 'These are concept sites, not client work. The chiringuito at the top of the page is one too. They show how different two places can look. Yours would start from your own food, room and people.',
      keys: ['oleaje', 'raiz'],
    },
    faqs: [
      { q: 'How much does a restaurant website in Málaga cost?', a: `From ${tapa} + IVA for one page with your menu, hours, location and a booking or WhatsApp button. Up to six pages, with allergens on the menu and online bookings, is ${menu} + IVA. A fully custom site starts at ${custom} + IVA. You get a fixed price in writing.` },
      { q: 'How long does it take?', a: 'You see a free demo within 24 hours. After that, a one-page site is usually live in 2–4 days, a full site with menus and bookings in about a week, and a fully custom one in a few weeks. Most of that time is waiting for photos and text, and we help with both.' },
      { q: 'Will the website be in Spanish and English?', a: 'Yes. Every site we build has both versions of every page. If your street is full of visitors from elsewhere, we can add other languages, such as German, French or Dutch.' },
      { q: 'Do you have an office in Málaga, and can we meet?', a: 'We don’t have an office in Málaga. We work with businesses all over Spain, mostly by call and WhatsApp, and we meet in person when it helps.' },
      { q: 'What do you need from us for the free demo?', a: 'A link to your current website, Instagram or Google Maps listing. We use it for your name, menu and photos, and send you a private link within 24 hours. If you don’t like the demo, you don’t pay.' },
    ],
  }
}

function es(): MalagaContent {
  const [tapa, menu, custom] = prices('es')
  return {
    path: MALAGA_PATHS.es,
    metaTitle: 'Diseño web para restaurantes en Málaga | Zevu',
    metaDescription: `Diseño web para restaurantes, bares y cafeterías en Málaga. Carta en español e inglés, botón de reserva o WhatsApp, desde ${tapa} + IVA. Demo gratis en 24 horas.`,
    crumb: 'Málaga',
    link: { before: '¿Tu local está en Málaga? Lee sobre', text: 'diseño web para restaurantes en Málaga' },
    headline: ['Diseño web para', 'restaurantes en Málaga.'],
    intro: `En Zevu diseñamos y desarrollamos webs para restaurantes, bares y cafeterías en Málaga, en español y en inglés. Los precios empiezan en ${tapa} + IVA por una web de una página con tu carta, horario, ubicación y un botón de reserva o WhatsApp. Cuéntanos cómo es tu local y en 24 horas tienes una demo gratis, antes de pagar nada.`,
    heroConcept: 'olaola',
    local: {
      eyebrow: 'En Málaga',
      title: ['Lo que tu web', 'tiene que resolver aquí.'],
      lede: 'En la misma ciudad hay cruceristas a mediodía, vecinos los domingos y semanas tranquilas en invierno. Tu web tiene que servirles a todos.',
      items: [
        { title: 'Para el barrio y para el que viene de fuera', body: 'En el centro, la misma mesa puede ser el martes para una pareja que acaba de bajar de un crucero y el domingo para una familia de Huelin. La pareja quiere saber qué se come y dónde estás. La familia, si la cocina sigue abierta y si caben ocho. La portada tiene que responder a los dos.' },
        { title: 'Una carta que se explica sola', body: 'Espetos, gazpachuelo, porra antequerana. Quien es de aquí no necesita más. Quien viene de fuera, sí: por eso la carta en inglés mantiene el nombre en español y añade una línea que cuenta qué llega a la mesa. Con el café pasa lo mismo: “nube” y “sombra” no le dicen nada a quien ha aterrizado esta mañana.' },
        { title: 'Se decide andando, con el móvil', body: 'Entre la calle Larios y Muelle Uno, o por el paseo marítimo de Pedregalejo, siempre hay otro sitio unos pasos más allá. La gente compara en el móvil mientras camina. La carta, los precios y el horario de hoy tienen que abrirse rápido con datos móviles, y el cómo llegar tiene que estar a un toque.' },
        { title: 'Un horario que sigue el calendario', body: 'La Semana Santa, la Feria de agosto, una semana de descanso en enero: todo eso cambia tu horario. Si tu web y Google no dicen lo mismo, alguien se encuentra la persiana bajada. Dejamos los dos con el mismo horario y, con el plan de mantenimiento, nos mandas el cambio y actualizamos tu web.' },
        { title: 'Los meses más tranquilos', body: 'En enero y febrero vienen menos visitantes y la semana depende de la gente que vive aquí. Es cuando más ayuda tener en la primera pantalla el menú del día, el evento del jueves o una forma clara de preguntar por una cena de grupo.' },
        { title: 'Fácil de encontrar, en el centro o en la playa', body: 'A un malagueño le basta con “por la plaza de la Merced”. Un visitante necesita la calle, una referencia y saber si estás en el centro o en El Palo. Ponemos un mapa y escribimos la dirección exactamente como aparece en tu ficha de Google.' },
      ],
    },
    included: {
      title: ['Qué', 'incluye.'],
      items: [
        'Un diseño hecho para tu local. No usamos plantillas.',
        'Tu carta como página web, en español y en inglés.',
        'Un botón de reserva o WhatsApp, siempre a mano.',
        'Horario, mapa y dirección iguales que en tu ficha de Google.',
        'Tu ficha de Google Business, configurada junto con la web.',
        'El dominio, el contenido y la web son tuyos.',
      ],
    },
    concepts: {
      eyebrow: 'Conceptos',
      title: ['Locales imaginarios,', 'diseños de verdad.'],
      lede: 'Son webs de concepto, no trabajos para clientes. El chiringuito del principio de la página también lo es. Enseñan lo distintos que pueden ser dos sitios. La tuya partiría de tu cocina, tu local y tu gente.',
      keys: ['oleaje', 'raiz'],
    },
    faqs: [
      { q: '¿Cuánto cuesta una web para un restaurante en Málaga?', a: `Desde ${tapa} + IVA por una página con tu carta, horario, ubicación y un botón de reserva o WhatsApp. Una web de hasta seis páginas, con alérgenos en la carta y reservas online, cuesta ${menu} + IVA. Una totalmente a medida, desde ${custom} + IVA. Te damos un precio cerrado, por escrito.` },
      { q: '¿Cuánto se tarda?', a: 'La demo gratis la ves en 24 horas. Después, una web de una página suele estar lista en 2–4 días, una completa con carta y reservas en una semana más o menos, y una totalmente a medida en unas semanas. La mayor parte de ese tiempo es esperar fotos y textos, y te ayudamos con ambos.' },
      { q: '¿La web estará en español y en inglés?', a: 'Sí. Todas las webs que hacemos tienen las dos versiones de cada página. Si a tu zona vienen visitantes de otros países, podemos añadir más idiomas, como alemán, francés u holandés.' },
      { q: '¿Tenéis oficina en Málaga? ¿Podemos vernos?', a: 'No tenemos oficina en Málaga. Trabajamos con negocios de toda España, casi siempre por videollamada y WhatsApp, y nos vemos en persona cuando ayuda.' },
      { q: '¿Qué necesitáis para hacer la demo gratis?', a: 'Un enlace a tu web actual, a tu Instagram o a tu ficha de Google Maps. De ahí sacamos el nombre, la carta y las fotos, y en 24 horas te mandamos un enlace privado. Si la demo no te gusta, no pagas.' },
    ],
  }
}

export const MALAGA: Record<Locale, MalagaContent> = { en: en(), es: es() }
