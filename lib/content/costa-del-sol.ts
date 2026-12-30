import { areaPrices, type AreaContent } from './area-shared'
import type { Locale } from './types'

/**
 * Copy for the Costa del Sol page: the whole coast except Málaga city, which has its own page.
 * Resident numbers are per municipality, from the INE table linked beside them.
 * Never claim an office, clients, reviews or results there, and don't promise to meet in person.
 */
export const COSTA_DEL_SOL_PATHS: Record<Locale, string> = {
  en: '/restaurant-website-design-costa-del-sol',
  es: '/es/diseno-web-restaurantes-costa-del-sol',
}

function en(): AreaContent {
  const [tapa, menu, custom] = areaPrices('en')
  return {
    path: COSTA_DEL_SOL_PATHS.en,
    metaTitle: 'Restaurant Website Design, Costa del Sol | Zevu',
    metaDescription: `Websites for restaurants, bars and cafés in Marbella, Fuengirola, Estepona, Mijas and nearby. From ${tapa} + IVA. Free demo in 24 hours.`,
    crumb: 'Costa del Sol',
    headline: ['Restaurant website design', 'on the Costa del Sol.'],
    intro: `Zevu designs and builds websites for restaurants, bars and cafés on the Costa del Sol: Marbella, Fuengirola, Estepona, Mijas and the towns between Manilva and Nerja. Every site comes in English and Spanish. Prices start at ${tapa} + IVA for a one-page site with your menu, hours, location and a contact or WhatsApp button. Tell us about your place and you get a free demo within 24 hours, before you pay anything.`,
    hero: { caseSlug: 'ondina', kind: 'beach club' },
    local: {
      eyebrow: 'On the Costa del Sol',
      title: ['One coast,', 'many towns.'],
      lede: 'The people who live in Fuengirola are not the people who live in Estepona. Your website should be written for the town you are in.',
      items: [
        { title: 'Marbella', body: ['About a third of Marbella’s 163,012 residents are not Spanish, and no single nationality stands out (', 'INE, 1 January 2026', '). Clear English matters here, with short sentences and prices on the menu. Say which part you are in too: the old town, Puerto Banús and San Pedro are separate trips.'] },
        { title: 'Fuengirola', body: ['Finns are the largest foreign group in Fuengirola, with 4,528 residents. The British come next with 4,211, then Moroccans and Swedes (', 'INE, 1 January 2026', '). English and Spanish are included in your site. If your regulars are Nordic, we can add Finnish or Swedish.'] },
        { title: 'Estepona', body: ['Seven in ten people in Estepona are Spanish, and the British are the largest foreign group, with 4,029 residents (', 'INE, 1 January 2026', '). The Spanish version can’t be an afterthought. Both languages should have the same menu, the same hours and the same photos.'] },
        { title: 'Mijas', body: ['Mijas has 7,524 British residents, more than Marbella or Fuengirola (', 'INE, 1 January 2026', '). It also covers both the white village in the hills and La Cala on the coast. An address that only says “Mijas” can send a table of six to the wrong one, so the map and directions come first.'] },
        { title: 'Torremolinos to Manilva', body: ['The same offer covers Torremolinos, Benalmádena, Casares and Manilva. The mix changes from one to the next: in Manilva, about one resident in eight is British (', 'INE, 1 January 2026', '). We ask who eats at yours before we decide what goes on the first screen.'] },
        { title: 'Rincón de la Victoria to Nerja', body: ['East of Málaga, nine in ten residents of Rincón de la Victoria are Spanish, while Torrox has more Germans (1,980) than British (1,724) (', 'INE, 1 January 2026', '). In Torre del Mar and Nerja it is different again. We can add German where it is useful, and leave it out where it isn’t.'] },
      ],
    },
    concepts: {
      lede: 'Ondina, the beach club at the top of the page, is set on this coast but doesn’t exist. The cocktail bar and the seafood restaurant below are made up too. All three are concepts, not client work.',
      keys: ['nocturno', 'oleaje'],
    },
    faqs: [
      { q: 'How much does a restaurant website cost on the Costa del Sol?', a: `The price is the same in every town. One page with your menu, hours, location and a contact or WhatsApp button is from ${tapa} + IVA. Up to six pages, with allergens on the menu and online bookings, is ${menu} + IVA, and fully custom sites are from ${custom} + IVA. You have the fixed price in writing before we start.` },
      { q: 'How long does it take?', a: 'You can look at a free demo within 24 hours. From there, one page usually takes 2–4 days, a full site with menus and bookings about a week, and a fully custom site a few weeks. It goes faster if your photos and text are ready, and we help if they aren’t.' },
      { q: 'Which languages can the website have?', a: 'English and Spanish come as standard on every page. On this coast, Finnish, Swedish and German are the ones to consider adding, depending on your town and your guests.' },
      { q: 'Do you have an office here, and can we meet?', a: 'There is no Zevu office on the Costa del Sol. We work with businesses all over Spain by call and WhatsApp, from the first question to the finished site.' },
      { q: 'What do you need for the free demo?', a: 'A link to your website, your Instagram or your Google Maps listing is enough. We use the name, menu and photos we find there, and you get a private link within 24 hours. If the demo isn’t for you, there is nothing to pay.' },
    ],
    more: { before: 'To see what affects the price, read', text: 'how much a restaurant website costs in Spain', after: '.', href: '/blog/restaurant-website-cost', work: 'See our concept work' },
  }
}

function es(): AreaContent {
  const [tapa, menu, custom] = areaPrices('es')
  return {
    path: COSTA_DEL_SOL_PATHS.es,
    metaTitle: 'Diseño web para restaurantes en la Costa del Sol | Zevu',
    metaDescription: `Webs para restaurantes, bares y cafeterías en Marbella, Fuengirola, Estepona, Mijas y alrededores. Desde ${tapa} + IVA. Demo gratis en 24 horas.`,
    crumb: 'Costa del Sol',
    headline: ['Diseño web para restaurantes', 'en la Costa del Sol.'],
    intro: `En Zevu diseñamos y desarrollamos webs para restaurantes, bares y cafeterías de la Costa del Sol: Marbella, Fuengirola, Estepona, Mijas y los municipios que van de Manilva a Nerja. Todas incluyen versión en español y en inglés. Los precios empiezan en ${tapa} + IVA por una web de una página con tu carta, horario, ubicación y un botón de contacto o WhatsApp. Cuéntanos cómo es tu local y en 24 horas tienes una demo gratis, antes de pagar nada.`,
    hero: { caseSlug: 'ondina', kind: 'beach club' },
    local: {
      eyebrow: 'En la Costa del Sol',
      title: ['Una costa,', 'muchos pueblos.'],
      lede: 'En Fuengirola no vive la misma gente que en Estepona. Tu web tiene que estar pensada para el sitio en el que estás.',
      items: [
        { title: 'Marbella', body: ['Cerca de un tercio de los 163.012 habitantes de Marbella son extranjeros, y ninguna nacionalidad destaca sobre las demás (', 'INE, 1 de enero de 2026', '). Aquí hace falta un inglés claro, con frases cortas y los precios en la carta. Di también en qué zona estás: el casco antiguo, Puerto Banús y San Pedro no quedan al lado.'] },
        { title: 'Fuengirola', body: ['Los finlandeses son el grupo extranjero más numeroso de Fuengirola, con 4.528 residentes. Les siguen los británicos, con 4.211, y después los marroquíes y los suecos (', 'INE, 1 de enero de 2026', '). Tu web incluye español e inglés. Si tienes muchos clientes nórdicos, podemos añadir finés o sueco.'] },
        { title: 'Estepona', body: ['Siete de cada diez habitantes de Estepona son españoles, y el grupo extranjero más numeroso es el británico, con 4.029 residentes (', 'INE, 1 de enero de 2026', '). El español no puede quedar en segundo plano. Los dos idiomas tienen que llevar la misma carta, el mismo horario y las mismas fotos.'] },
        { title: 'Mijas', body: ['En Mijas viven 7.524 británicos, más que en Marbella o en Fuengirola (', 'INE, 1 de enero de 2026', '). Además, el municipio abarca tanto Mijas Pueblo, en la sierra, como La Cala, en la costa. Si la dirección solo dice “Mijas”, una mesa de seis puede acabar en el sitio equivocado, así que el mapa y las indicaciones van primero.'] },
        { title: 'De Torremolinos a Manilva', body: ['La misma oferta vale para Torremolinos, Benalmádena, Casares y Manilva. La clientela cambia de un municipio a otro: en Manilva, cerca de uno de cada ocho habitantes es británico (', 'INE, 1 de enero de 2026', '). Antes de decidir qué va en la primera pantalla, te preguntamos quién come en tu local.'] },
        { title: 'De Rincón de la Victoria a Nerja', body: ['Al este de Málaga, nueve de cada diez habitantes de Rincón de la Victoria son españoles, mientras que en Torrox hay más alemanes (1.980) que británicos (1.724) (', 'INE, 1 de enero de 2026', '). En Torre del Mar y en Nerja la mezcla es otra. Podemos añadir alemán donde sirva y no ponerlo donde sobre.'] },
      ],
    },
    concepts: {
      lede: 'Ondina, el beach club del principio de la página, está ambientado en esta costa, pero no existe. La coctelería y la marisquería de abajo también son inventadas. Los tres son conceptos, no trabajos para clientes.',
      keys: ['nocturno', 'oleaje'],
    },
    faqs: [
      { q: '¿Cuánto cuesta una web para un restaurante en la Costa del Sol?', a: `El precio es el mismo en todos los municipios. Una página con tu carta, horario, ubicación y un botón de contacto o WhatsApp sale desde ${tapa} + IVA. Hasta seis páginas, con alérgenos en la carta y reservas online, son ${menu} + IVA, y las webs totalmente a medida, desde ${custom} + IVA. Tienes el precio cerrado por escrito antes de empezar.` },
      { q: '¿Cuánto se tarda?', a: 'En 24 horas puedes ver una demo gratis. A partir de ahí, una página suele llevar 2–4 días; una web completa con carta y reservas, más o menos una semana; y una totalmente a medida, unas semanas. Va más rápido si ya tienes las fotos y los textos, y si no, te ayudamos.' },
      { q: '¿En qué idiomas puede estar la web?', a: 'Todas las páginas vienen en español y en inglés. En esta costa, los idiomas que más sentido puede tener añadir son el finés, el sueco y el alemán, según tu municipio y tus clientes.' },
      { q: '¿Tenéis oficina aquí? ¿Podemos vernos?', a: 'Zevu no tiene oficina en la Costa del Sol. Trabajamos con negocios de toda España por llamada y WhatsApp, desde la primera pregunta hasta la web terminada.' },
      { q: '¿Qué necesitáis para la demo gratis?', a: 'Basta con un enlace a tu web, a tu Instagram o a tu ficha de Google Maps. Usamos el nombre, la carta y las fotos que encontramos ahí, y recibes un enlace privado en 24 horas. Si la demo no es para ti, no hay nada que pagar.' },
    ],
    more: { before: 'Para saber qué influye en el precio, lee', text: 'cuánto cuesta una página web para un restaurante', after: '.', href: '/es/blog/cuanto-cuesta-pagina-web-restaurante', work: 'Ver nuestros conceptos' },
  }
}

export const COSTA_DEL_SOL: Record<Locale, AreaContent> = { en: en(), es: es() }
