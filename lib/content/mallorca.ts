import { areaPrices, type AreaContent } from './area-shared'
import type { Locale } from './types'

/**
 * Copy for the Mallorca page. The INE numbers cover all the Balearic Islands: never present them as Mallorca only.
 * Never claim an office, clients, reviews or results there, and don't promise to meet in person.
 */
export const MALLORCA_PATHS: Record<Locale, string> = {
  en: '/restaurant-website-design-mallorca',
  es: '/es/diseno-web-restaurantes-mallorca',
}

function en(): AreaContent {
  const [tapa, menu, custom] = areaPrices('en')
  return {
    path: MALLORCA_PATHS.en,
    metaTitle: 'Restaurant Website Design in Mallorca | Zevu',
    metaDescription: `Website design for restaurants, bars and cafés in Mallorca. English and Spanish included, from ${tapa} + IVA. See a free demo within 24 hours.`,
    crumb: 'Mallorca',
    headline: ['Restaurant website', 'design in Mallorca.'],
    intro: `Zevu designs and builds websites for restaurants, bars and cafés in Mallorca, from Palma and Calvià to Sóller and Pollença. Every site comes in English and Spanish, and we can add German or Catalan. Prices start at ${tapa} + IVA for a one-page site with your menu, hours, location and a contact or WhatsApp button. Tell us about your place and you get a free demo within 24 hours, before you pay anything.`,
    hero: { caseSlug: 'ondina', kind: 'beach club' },
    local: {
      eyebrow: 'In Mallorca',
      title: ['Ready before', 'they set off.'],
      lede: 'Your website has to say when you are open, what you serve and what the place looks like, before anyone gets in the car.',
      items: [
        { title: 'A season with a start and an end', body: 'Many places in the resorts close for winter. Show the date you open and the date you close, and what happens in between: closed until spring, weekends only, or open as usual. Summer hours should not still be on your site in November.' },
        { title: 'German as well as English', body: ['The Balearic Islands have 23,366 German and 18,326 British residents (', 'INE, 1 January 2026', '), as well as summer visitors. Those numbers are for all the islands together, not Mallorca alone. English and Spanish are included in your site, and German and Catalan can be added.'] },
        { title: 'Chosen before the drive', body: 'Someone in Palma is thinking about dinner in Sóller or Pollença. Before they leave, they check the menu, the prices, tonight’s hours and the parking. All of that has to open quickly on a phone, with no PDF to download.' },
        { title: 'Local dishes keep their names', body: 'Pa amb oli, tumbet and frito mallorquín stay as they are on every version of the menu. Next to each one goes a short line that says what it is. First-time visitors can order without asking, and locals still recognise the dish.' },
        { title: 'It has to look like the place', body: 'People compare terraces, views and rooms on their phones. We show your real photos, large, and keep the text around them short. If the terrace is the reason to come, it goes first.' },
      ],
    },
    concepts: {
      lede: 'Ondina, at the top of the page, is an imaginary beach club, and the two below are invented as well. They are concepts, not client work. Your site would start from your food, your rooms and your view.',
      keys: ['raiz', 'oleaje'],
    },
    faqs: [
      { q: 'How much does a restaurant website cost in Mallorca?', a: `Prices start at ${tapa} + IVA. That is one page with your menu, hours, location and a contact or WhatsApp button. For ${menu} + IVA you get up to six pages, with allergens on the menu and online bookings, and a fully custom site is from ${custom} + IVA. We agree a fixed price in writing first.` },
      { q: 'How long does it take?', a: 'Allow 2–4 days for a one-page site, about a week for a full site with menus and bookings, and a few weeks for a fully custom one. You see a free demo before that, within 24 hours. The usual delay is photos and text, so we help with those.' },
      { q: 'Which languages can the website have?', a: 'Every page comes in English and Spanish. German and Catalan can be added, and so can other languages if your guests need them.' },
      { q: 'Do you have an office here, and can we meet?', a: 'We have no office in Mallorca. Our work with businesses all over Spain is done by call and WhatsApp, and it would be the same for yours.' },
      { q: 'What do you need for the free demo?', a: 'Send us your website, Instagram or Google Maps link. We take the name, menu and photos from it and build the demo, and you get a private link within 24 hours. You pay nothing if you don’t like it.' },
    ],
    more: { before: 'For a full breakdown of prices, read', text: 'how much a restaurant website costs in Spain', after: '.', href: '/blog/restaurant-website-cost', work: 'See our concept work' },
  }
}

function es(): AreaContent {
  const [tapa, menu, custom] = areaPrices('es')
  return {
    path: MALLORCA_PATHS.es,
    metaTitle: 'Diseño web para restaurantes en Mallorca | Zevu',
    metaDescription: `Diseño web para restaurantes, bares y cafeterías en Mallorca. Español e inglés incluidos, desde ${tapa} + IVA. Tu demo gratis, en 24 horas.`,
    crumb: 'Mallorca',
    headline: ['Diseño web para', 'restaurantes en Mallorca.'],
    intro: `En Zevu diseñamos y desarrollamos webs para restaurantes, bares y cafeterías de Mallorca, desde Palma y Calvià hasta Sóller y Pollença. Todas incluyen versión en español y en inglés, y podemos añadir alemán o catalán. Los precios empiezan en ${tapa} + IVA por una web de una página con tu carta, horario, ubicación y un botón de contacto o WhatsApp. Cuéntanos cómo es tu local y en 24 horas tienes una demo gratis, antes de pagar nada.`,
    hero: { caseSlug: 'ondina', kind: 'beach club' },
    local: {
      eyebrow: 'En Mallorca',
      title: ['Todo claro', 'antes de salir.'],
      lede: 'Tu web tiene que decir cuándo abres, qué se come y cómo es el sitio antes de que nadie coja el coche.',
      items: [
        { title: 'Una temporada que empieza y acaba', body: 'En las zonas turísticas, muchos locales cierran en invierno. Pon la fecha de apertura, la de cierre y qué pasa entre una y otra: cerrado hasta primavera, solo fines de semana o abierto como siempre. En noviembre, tu web ya no debería enseñar el horario de verano.' },
        { title: 'Alemán, además de inglés', body: ['En Illes Balears hay 23.366 residentes alemanes y 18.326 británicos (', 'INE, 1 de enero de 2026', '), además de quienes vienen en verano. Son cifras de todas las islas juntas, no solo de Mallorca. Tu web incluye español e inglés, y se pueden añadir alemán y catalán.'] },
        { title: 'Se decide antes de conducir', body: 'Alguien en Palma está pensando en cenar en Sóller o en Pollença. Antes de salir mira la carta, los precios, el horario de esa noche y dónde aparcar. Todo eso tiene que abrirse rápido en el móvil, sin descargar un PDF.' },
        { title: 'Los platos de aquí, con su nombre', body: 'Pa amb oli, tumbet y frito mallorquín se llaman igual en todas las versiones de la carta. Al lado va una línea corta que explica qué son. Quien viene por primera vez puede pedir sin preguntar, y quien es de la isla reconoce el plato.' },
        { title: 'Que se parezca a tu local', body: 'La gente compara terrazas, vistas y salas en el móvil. Usamos tus fotos reales, en grande, y con poco texto alrededor. Si la gente viene por la terraza, la terraza va primero.' },
      ],
    },
    concepts: {
      lede: 'Ondina, al principio de la página, es un beach club imaginario, y los dos de abajo también son inventados. Son conceptos, no trabajos para clientes. Tu web partiría de tu cocina, tus salas y tus vistas.',
      keys: ['raiz', 'oleaje'],
    },
    faqs: [
      { q: '¿Cuánto cuesta una web para un restaurante en Mallorca?', a: `Los precios empiezan en ${tapa} + IVA: una página con tu carta, horario, ubicación y un botón de contacto o WhatsApp. Por ${menu} + IVA tienes hasta seis páginas, con alérgenos en la carta y reservas online, y una web totalmente a medida cuesta desde ${custom} + IVA. Antes de empezar acordamos un precio cerrado por escrito.` },
      { q: '¿Cuánto se tarda?', a: 'Cuenta con 2–4 días para una web de una página, alrededor de una semana para una completa con carta y reservas, y unas semanas para una totalmente a medida. Antes de eso ves una demo gratis, en 24 horas. Lo que suele retrasarlo son las fotos y los textos, así que te echamos una mano con ellos.' },
      { q: '¿En qué idiomas puede estar la web?', a: 'Todas las páginas están en español y en inglés. Se pueden añadir alemán y catalán, y también otros idiomas si tus clientes los necesitan.' },
      { q: '¿Tenéis oficina aquí? ¿Podemos vernos?', a: 'No tenemos oficina en Mallorca. Con negocios de toda España trabajamos por llamada y WhatsApp, y con el tuyo sería igual.' },
      { q: '¿Qué necesitáis para la demo gratis?', a: 'Mándanos el enlace de tu web, tu Instagram o tu ficha de Google Maps. De ahí sacamos el nombre, la carta y las fotos para montar la demo, y recibes un enlace privado en 24 horas. Si no te convence, no pagas nada.' },
    ],
    more: { before: 'Para ver los precios con más detalle, lee', text: 'cuánto cuesta una página web para un restaurante', after: '.', href: '/es/blog/cuanto-cuesta-pagina-web-restaurante', work: 'Ver nuestros conceptos' },
  }
}

export const MALLORCA: Record<Locale, AreaContent> = { en: en(), es: es() }
