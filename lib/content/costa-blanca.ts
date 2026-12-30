import { areaPrices, type AreaContent } from './area-shared'
import type { Locale } from './types'

/**
 * Copy for the Costa Blanca page. Resident numbers are from the INE table linked beside them.
 * Never claim an office, clients, reviews or results there, and don't promise to meet in person.
 */
export const COSTA_BLANCA_PATHS: Record<Locale, string> = {
  en: '/restaurant-website-design-costa-blanca',
  es: '/es/diseno-web-restaurantes-costa-blanca',
}

function en(): AreaContent {
  const [tapa, menu, custom] = areaPrices('en')
  return {
    path: COSTA_BLANCA_PATHS.en,
    metaTitle: 'Restaurant Website Design, Costa Blanca | Zevu',
    metaDescription: `Websites for restaurants, bars and cafés on the Costa Blanca, in English and Spanish. From ${tapa} + IVA, with a free demo within 24 hours.`,
    crumb: 'Costa Blanca',
    headline: ['Restaurant website design', 'on the Costa Blanca.'],
    intro: `Zevu designs and builds websites for restaurants, bars and cafés on the Costa Blanca, from Dénia and Jávea to Benidorm, Alicante and Torrevieja. Every site comes in English and Spanish. Prices start at ${tapa} + IVA for a one-page site with your menu, hours, location and a contact or WhatsApp button. Tell us about your place and you get a free demo within 24 hours, before you pay anything.`,
    hero: { concept: 'olaola' },
    local: {
      eyebrow: 'On the Costa Blanca',
      title: ['Regulars first,', 'visitors too.'],
      lede: 'Some of your guests live ten minutes away and some are here for a week. They look for different things, and often in different languages.',
      items: [
        { title: 'Residents, not only tourists', body: ['Alicante province has 68,243 registered British residents, more than any other province in Spain (', 'INE, 1 January 2026', '). Many guests live nearby and come back. They already know where you are, so the first screen should tell them what is on this week: the specials, the quiz night, Sunday lunch.'] },
        { title: 'More than two languages', body: ['English and Spanish are included in every site. Among northern Europeans in the province, the next largest groups after the British are Dutch (20,530), German (15,821) and Belgian (15,183) residents (', 'INE, 1 January 2026', '). If they are a big part of your dining room, we can add another language.'] },
        { title: 'Rice dishes, explained', body: 'Someone new to the area may not know what arroz a banda or caldero is. We leave the names in Spanish and put a short explanation in English underneath. If a rice is made for two people or takes extra time, the menu says so before anyone orders.' },
        { title: 'Easy to reach by car', body: 'Guests often drive over from another town or an urbanisation. For them, where to park matters as much as the street name. We put parking, a map link and a landmark to look out for next to the address.' },
        { title: 'Open in winter', body: 'Residents are here all year. If you stay open when others close, say it near the top of the site and write out the winter hours. Put the same hours on your Google listing too, or people will see two different answers.' },
      ],
    },
    concepts: {
      lede: 'None of these places exist. Ola Ola, the beach bar at the top of the page, is a concept too, and none of them is client work. We made them to show how far apart two designs can be.',
      keys: ['oleaje', 'almendro'],
    },
    faqs: [
      { q: 'How much does a restaurant website cost on the Costa Blanca?', a: `A one-page site with your menu, hours, location and a contact or WhatsApp button starts at ${tapa} + IVA. A site of up to six pages, with allergens on the menu and online bookings, costs ${menu} + IVA. Fully custom sites start at ${custom} + IVA. The price is fixed and you get it in writing.` },
      { q: 'How long does it take?', a: 'The free demo is ready within 24 hours. If you go ahead, a one-page site is usually live in 2–4 days and a full site with menus and bookings in about a week. A fully custom site takes a few weeks. Photos and text are what people wait for most, and we help with both.' },
      { q: 'Which languages can the website have?', a: 'English and Spanish are included, with every page in both. We can add others, such as Dutch, German or French.' },
      { q: 'Do you have an office here, and can we meet?', a: 'No, we don’t have an office on the Costa Blanca. We work by call and WhatsApp with businesses all over Spain, so that is how we would work with you too.' },
      { q: 'What do you need for the free demo?', a: 'One link: your current website, your Instagram or your Google Maps listing. Your name, menu and photos come from there, and we send you a private link to the demo within 24 hours. If you don’t like it, you don’t pay.' },
    ],
    more: { before: 'If you are still comparing quotes, read', text: 'what a restaurant website costs in Spain', after: '.', href: '/blog/restaurant-website-cost', work: 'See our concept work' },
  }
}

function es(): AreaContent {
  const [tapa, menu, custom] = areaPrices('es')
  return {
    path: COSTA_BLANCA_PATHS.es,
    metaTitle: 'Diseño web para restaurantes en la Costa Blanca | Zevu',
    metaDescription: `Webs para restaurantes, bares y cafeterías en la Costa Blanca, en español e inglés. Desde ${tapa} + IVA y con demo gratis en 24 horas.`,
    crumb: 'Costa Blanca',
    headline: ['Diseño web para restaurantes', 'en la Costa Blanca.'],
    intro: `En Zevu diseñamos y desarrollamos webs para restaurantes, bares y cafeterías de la Costa Blanca, desde Dénia y Jávea hasta Benidorm, Alicante y Torrevieja. Todas incluyen versión en español y en inglés. Los precios empiezan en ${tapa} + IVA por una web de una página con tu carta, horario, ubicación y un botón de contacto o WhatsApp. Cuéntanos cómo es tu local y en 24 horas tienes una demo gratis, antes de pagar nada.`,
    hero: { concept: 'olaola' },
    local: {
      eyebrow: 'En la Costa Blanca',
      title: ['Clientes de aquí', 'y de paso.'],
      lede: 'Unos clientes viven a diez minutos y otros vienen a pasar una semana. No buscan lo mismo y, muchas veces, tampoco leen en el mismo idioma.',
      items: [
        { title: 'Residentes, no solo turistas', body: ['En la provincia de Alicante hay 68.243 residentes británicos, más que en ninguna otra provincia de España (', 'INE, 1 de enero de 2026', '). Muchos clientes viven cerca y repiten. Ya saben dónde estás, así que lo primero que tienen que ver es qué hay esta semana: las sugerencias, la noche de quiz, la comida del domingo.'] },
        { title: 'Más de dos idiomas', body: ['El español y el inglés van incluidos en todas las webs. Entre los residentes del norte de Europa en la provincia, los grupos más numerosos después del británico son el neerlandés (20.530), el alemán (15.821) y el belga (15.183) (', 'INE, 1 de enero de 2026', '). Si son buena parte de tu clientela, podemos añadir otro idioma.'] },
        { title: 'Arroces bien explicados', body: 'Quien acaba de llegar a la zona quizá no sepa qué es un arroz a banda o un caldero. En la versión en inglés dejamos el nombre en español y debajo ponemos una explicación breve. Si un arroz es para dos personas o tarda más, la carta lo avisa antes de pedir.' },
        { title: 'Fácil de encontrar en coche', body: 'Es habitual venir en coche desde otro pueblo o desde una urbanización. En ese caso, saber dónde aparcar importa tanto como el nombre de la calle. Junto a la dirección ponemos el aparcamiento, un enlace al mapa y una referencia fácil de reconocer.' },
        { title: 'Abierto en invierno', body: 'Los residentes están aquí todo el año. Si abres cuando otros cierran, dilo al principio de la web y pon el horario de invierno completo. Pon el mismo en tu ficha de Google, o la gente verá dos horarios distintos.' },
      ],
    },
    concepts: {
      lede: 'Ninguno de estos locales existe. Ola Ola, el chiringuito del principio de la página, también es un concepto, y ninguno es un trabajo para un cliente. Los hicimos para enseñar lo diferentes que pueden ser dos diseños.',
      keys: ['oleaje', 'almendro'],
    },
    faqs: [
      { q: '¿Cuánto cuesta una web para un restaurante en la Costa Blanca?', a: `Una web de una página con tu carta, horario, ubicación y un botón de contacto o WhatsApp cuesta desde ${tapa} + IVA. Una de hasta seis páginas, con alérgenos en la carta y reservas online, cuesta ${menu} + IVA. Las webs totalmente a medida empiezan en ${custom} + IVA. El precio es cerrado y te lo damos por escrito.` },
      { q: '¿Cuánto se tarda?', a: 'La demo gratis está lista en 24 horas. Si sigues adelante, una web de una página suele estar publicada en 2–4 días y una completa, con carta y reservas, en una semana más o menos. Una totalmente a medida lleva unas semanas. Lo que más se hace esperar son las fotos y los textos, y te ayudamos con ambos.' },
      { q: '¿En qué idiomas puede estar la web?', a: 'El español y el inglés están incluidos, con todas las páginas en los dos idiomas. Podemos añadir otros, como neerlandés, alemán o francés.' },
      { q: '¿Tenéis oficina aquí? ¿Podemos vernos?', a: 'No, no tenemos oficina en la Costa Blanca. Trabajamos por llamada y WhatsApp con negocios de toda España, y contigo lo haríamos igual.' },
      { q: '¿Qué necesitáis para la demo gratis?', a: 'Un solo enlace: tu web actual, tu Instagram o tu ficha de Google Maps. De ahí salen el nombre, la carta y las fotos, y en 24 horas te enviamos un enlace privado a la demo. Si no te gusta, no pagas.' },
    ],
    more: { before: 'Si estás comparando presupuestos, lee', text: 'cuánto cuesta una página web para un restaurante', after: '.', href: '/es/blog/cuanto-cuesta-pagina-web-restaurante', work: 'Ver nuestros conceptos' },
  }
}

export const COSTA_BLANCA: Record<Locale, AreaContent> = { en: en(), es: es() }
