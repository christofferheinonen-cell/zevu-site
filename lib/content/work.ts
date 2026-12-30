import type { ConceptKey, Locale } from './types'

/*
 * The work section (/work, /es/proyectos). To add a case study, add one entry to CASES (EN + ES), and put its
 * photos and a 1200 x 630 share image in public/work/. The index, both pages, the sitemap, the language switch
 * and the "Next" link all follow from this list.
 *
 * Every venue here is imaginary: say so in the first paragraph, and never call one a client.
 */

export interface WorkPhoto {
  /** File name in public/work without "-<width>.avif" and "-<width>.webp" (both are needed). `widths` lists the sizes that exist, smallest first. */
  file: string
  widths: number[]
  width: number
  height: number
  alt: string
  /** object-position on wide screens and on phones. */
  pos: string
  posPhone?: string
  saturate?: number
}

export interface Dish { name: string; second: string; price: number }
export interface Wine { name: string; region: string; scores: [number, number, number] }

/**
 * One row of the stacked name, spaced by eye and in em, so it holds at every size: `kern` is the space after each
 * letter but the last, `x` moves the row so the stems line up on the left, and `y` is extra space above it.
 */
export interface LockupRow { letters: string; kern: number[]; x: number; y: number }

export type WorkBlock =
  /** The idea, next to the name broken into syllables (decoration). */
  | { type: 'lockup'; title: string; body: string; rows: LockupRow[] }
  /** The idea, next to the bottle label. */
  | { type: 'label'; title: string; body: string; line: [string, string, string]; details: [string, string][] }
  /** The menu as a printed card. `second` is the language of the smaller line. */
  | { type: 'menu'; title: string; body: string; first: Locale; second: Locale; groups: { title: string; dishes: Dish[] }[] }
  /** A list scored from 0 to 5. */
  | { type: 'scores'; title: string; body: string; columns: [string, string, string, string, string]; outOf: string; wines: Wine[] }
  | { type: 'photo'; photo: WorkPhoto }
  /** The working concept website: a wide screenshot, then a phone and a detail. */
  | { type: 'website'; title: string; body: string; cta: string; desktop: WorkPhoto; phone: WorkPhoto; detail: WorkPhoto; detailTitle: string; detailBody: string }

export interface CaseCopy {
  meta: { title: string; description: string }
  kind: string
  facts: [string, string][]
  /** Short answer, straight after the photo. Must say that the venue is imaginary. */
  answer: string
  hero: WorkPhoto
  cardPos: string
  blocks: WorkBlock[]
  takeaways: string[]
}

export interface CaseStudy {
  slug: string
  name: string
  /** The homepage concept card that links here, if there is one. */
  concept?: ConceptKey
  /** Colours: `deep` and `light` pair up, `mid` is the block between them, `text` is the copy on paper. */
  colors: { deep: string; light: string; mid: string; card: string; text: string; name: string }
  /** Darkens the photo behind the header and the name, and behind the caption. */
  shade: { hero: string; card: string }
  copy: Record<Locale, CaseCopy>
}

export interface WorkUi {
  nav: string
  meta: { title: string; description: string }
  title: string
  intro: string
  concept: string
  takeawaysTitle: string
  next: string
  end: { title: string; body: string; cta: string }
  /** Link on the homepage card. */
  cardLink: (name: string) => string
}

export const WORK_UI: Record<Locale, WorkUi> = {
  en: {
    nav: 'Work',
    meta: {
      title: 'Restaurant and bar design concepts | Zevu',
      description: 'Design concepts by Zevu for imaginary venues: Ondina, a beach club on the Costa del Sol, and Raíz, a natural wine bar.',
    },
    title: 'Work',
    intro: 'Places we imagined and designed from the name to the website. They show how we think. Your place gets its own look.',
    concept: 'Concept',
    takeawaysTitle: 'What you can use from this',
    next: 'Next',
    end: {
      title: 'Yours exists.',
      body: 'Send us your place and see a preview of its new website within 24 hours. You only pay if you want to keep it.',
      cta: 'Get my free preview',
    },
    cardLink: name => `See the ${name} concept`,
  },
  es: {
    nav: 'Proyectos',
    meta: {
      title: 'Conceptos de diseño para restaurantes y bares | Zevu',
      description: 'Conceptos de diseño de Zevu para locales imaginarios: Ondina, un beach club en la Costa del Sol, y Raíz, un bar de vino natural.',
    },
    title: 'Proyectos',
    intro: 'Locales que hemos imaginado y diseñado, desde el nombre hasta la web. Muestran cómo pensamos. El tuyo tendrá su propio estilo.',
    concept: 'Concepto',
    takeawaysTitle: 'Qué puedes aplicar en tu local',
    next: 'Siguiente',
    end: {
      title: 'El tuyo existe.',
      body: 'Háblanos de tu local y verás una vista previa de su nueva web en menos de 24 horas. Solo pagas si quieres quedártela.',
      cta: 'Quiero mi vista previa gratis',
    },
    cardLink: name => `Ver el concepto de ${name}`,
  },
}

const ondinaHero = { file: 'ondina', widths: [800, 1000, 1333], width: 1333, height: 2000, pos: '50% 24%', posPhone: '50% 57%', saturate: 0.88 }
const ondinaTerrace = { file: 'ondina-terrace', widths: [800, 1600], width: 1600, height: 2000, pos: '50% 58%', saturate: 0.88 }
const raizHero = { file: 'raiz', widths: [800, 1000, 1333], width: 1333, height: 2000, pos: '50% 52%' }

const shots = (name: string, locale: Locale, alts: [string, string, string]) => {
  const shot = (part: string, widths: number[], width: number, height: number, alt: string): WorkPhoto => ({ file: `${name}-site-${part}-${locale}`, widths, width, height, pos: '50% 0%', alt })
  return {
    desktop: shot('desktop', [900, 1440, 2160], 1440, 900, alts[0]),
    phone: shot('phone', [390, 780], 390, 780, alts[1]),
    detail: shot('detail', [700, 1400], 1400, name === 'ondina' ? 719 : 1000, alts[2]),
  }
}

const ondinaRows: LockupRow[] = [
  { letters: 'On', kern: [-0.03], x: 0, y: 0 },
  { letters: 'di', kern: [-0.055], x: -0.005, y: 0.13 },
  { letters: 'na', kern: [-0.03], x: -0.045, y: -0.16 },
]

const dishes = {
  sardines: ['Sardines', 'Espeto de sardinas', 9],
  octopus: ['Octopus, paprika, potato', 'Pulpo a la brasa', 18],
  bass: ['Whole sea bass', 'Lubina entera', 26],
  tomatoes: ['Tomatoes, olive oil, salt', 'Tomate aliñado', 8],
  anchovies: ['Fried anchovies', 'Boquerones fritos', 11],
} as const
const dish = (k: keyof typeof dishes): Dish => ({ name: dishes[k][0], second: dishes[k][1], price: dishes[k][2] })
/** The menu is one design, English first, so it is the same on both language versions of the page. */
const ondinaMenu = {
  first: 'en' as const,
  second: 'es' as const,
  groups: [
    { title: 'From the grill', dishes: [dish('sardines'), dish('octopus'), dish('bass')] },
    { title: 'For the table', dishes: [dish('tomatoes'), dish('anchovies')] },
  ],
}

/** Also used by the Raíz card on the homepage, so the two can't drift apart. */
export const RAIZ_WINES: Wine[] = [
  { name: 'Xarel·lo brisat', region: 'Penedès', scores: [3, 4, 1] },
  { name: 'Garnacha de pie franco', region: 'Gredos', scores: [4, 2, 1] },
  { name: 'Ancestral rosado', region: 'Jumilla', scores: [2, 3, 5] },
]
export const RAIZ_LINE: [string, string, string] = ['Wine with ', 'dirt', ' on it.']
const raizDetails: [string, string][] = [['Garnacha', '2026'], ['Gredos', '75 cl']]

export const CASES: CaseStudy[] = [
  {
    slug: 'ondina',
    concept: 'ondina',
    name: 'Ondina',
    colors: { deep: '#123c42', light: '#eadfca', mid: '#c9b697', card: '#f5efe3', text: '#1a1612', name: '#f1ebe0' },
    shade: {
      hero: 'linear-gradient(#10262ba6, #10262b00 55%, #1a120c99)',
      card: 'linear-gradient(#10262b99, #10262b00 55%)',
    },
    copy: {
      en: {
        meta: {
          title: 'Ondina: beach club design concept | Zevu',
          description: 'A name, menu and website idea for an imaginary beach club near Mijas, designed by Zevu to feel like one place.',
        },
        kind: 'Beach club, Costa del Sol',
        facts: [['Place', 'Beach club'], ['Area', 'Costa del Sol'], ['Designed', 'Name, menu and website direction'], ['Status', 'Concept, an imaginary venue']],
        answer: 'Ondina is an imaginary beach club on the Costa del Sol. Zevu designed its name, menu and website direction to show how a venue can feel like the same place on the sign, on the table and on a phone.',
        hero: { ...ondinaHero, alt: 'Beach bar under thatched roofs, with three woven stools at the counter and the sea behind it' },
        cardPos: '50% 60%',
        blocks: [
          {
            type: 'website',
            title: 'A website that sells the front row',
            body: 'It opens the way you would see the place from above. Then it lets you book it: guests pick their own umbrella on a plan of the beach, for the day and the hours they want.',
            cta: 'Open the Ondina website',
            ...shots('ondina', 'en', ['The Ondina website on a computer: the name set in the water of an aerial beach photo', 'The Ondina website on a phone', 'Beach plan with open umbrellas that are free, folded ones that are taken, and the chosen one in orange']),
            detailTitle: 'The plan is the booking form',
            detailBody: 'Open umbrellas are free, folded ones are taken. Guests see what they are paying for, so a front-row price needs no explaining.',
          },
          {
            type: 'lockup',
            title: 'One name, one colour, one short menu',
            body: 'The name is drawn large enough to read from the sand. The green comes from deep water, not from a palette of summer colours. Everything else stays quiet, so the photos of the place do the work.',
            rows: ondinaRows,
          },
          {
            type: 'menu',
            title: 'A menu you can read before the first drink arrives',
            body: 'Five dishes in two short groups. English first, Spanish underneath, always in the same order. Prices sit beside the dish, in the same size, without euro signs.',
            ...ondinaMenu,
          },
          { type: 'photo', photo: { ...ondinaTerrace, alt: 'Terrace with rows of woven armchairs beside a pool, with a bay and hills in the distance' } },
        ],
        takeaways: [
          'Choose one colour that belongs to your place.',
          'Put the same name, in the same lettering, on the sign, the menu and the website.',
          'Cut the menu until every dish earns its line.',
        ],
      },
      es: {
        meta: {
          title: 'Ondina: concepto de diseño para un beach club | Zevu',
          description: 'Nombre, carta e idea de web para un beach club imaginario cerca de Mijas. Un concepto de Zevu en el que todo parece un mismo lugar.',
        },
        kind: 'Beach club, Costa del Sol',
        facts: [['Local', 'Beach club'], ['Zona', 'Costa del Sol'], ['Qué diseñamos', 'Nombre, carta y dirección de la web'], ['Estado', 'Concepto, un local imaginario']],
        answer: 'Ondina es un beach club imaginario en la Costa del Sol. Zevu diseñó el nombre, la carta y la dirección de la web para mostrar cómo un local puede sentirse el mismo en el rótulo, en la mesa y en el móvil.',
        hero: { ...ondinaHero, alt: 'Barra de playa bajo techos de paja, con tres taburetes trenzados y el mar al fondo' },
        cardPos: '50% 60%',
        blocks: [
          {
            type: 'website',
            title: 'Una web que vende la primera fila',
            body: 'Se abre como verías el sitio desde arriba. Y luego te deja reservarlo: cada cliente elige su sombrilla en un plano de la playa, para el día y las horas que quiera.',
            cta: 'Abrir la web de Ondina',
            ...shots('ondina', 'es', ['La web de Ondina en un ordenador: el nombre sobre el agua en una foto aérea de la playa', 'La web de Ondina en un móvil', 'Plano de la playa con sombrillas abiertas si están libres, cerradas si están ocupadas y la elegida en naranja']),
            detailTitle: 'El plano es el formulario de reserva',
            detailBody: 'Las sombrillas abiertas están libres; las cerradas, ocupadas. El cliente ve lo que paga, así que el precio de la primera fila se explica solo.',
          },
          {
            type: 'lockup',
            title: 'Un nombre, un color y una carta corta',
            body: 'El nombre es tan grande que se lee desde la arena. El verde sale del agua profunda, no de una paleta de colores de verano. Todo lo demás se queda en segundo plano para que hablen las fotos del sitio.',
            rows: ondinaRows,
          },
          {
            type: 'menu',
            title: 'Una carta que se lee antes de que llegue la primera copa',
            body: 'Cinco platos en dos grupos cortos. Primero en inglés y debajo en español, siempre en el mismo orden. El precio va junto al plato, al mismo tamaño y sin el símbolo del euro.',
            ...ondinaMenu,
          },
          { type: 'photo', photo: { ...ondinaTerrace, alt: 'Terraza con filas de sillones trenzados junto a una piscina, con una bahía y montes al fondo' } },
        ],
        takeaways: [
          'Elige un color que sea propio de tu local.',
          'Usa el mismo nombre, con la misma letra, en el rótulo, la carta y la web.',
          'Recorta la carta hasta que cada plato se gane su línea.',
        ],
      },
    },
  },
  {
    slug: 'raiz',
    name: 'Raíz',
    concept: 'raiz',
    colors: { deep: '#4a0f1c', light: '#e9c998', mid: '#b9a487', card: '#4a0f1c', text: '#4a0f1c', name: '#e9c998' },
    shade: {
      hero: 'linear-gradient(#0a0705b3, #0a070500 60%, #0a0705a6)',
      card: 'linear-gradient(#0a0705a6, #0a070500 55%)',
    },
    copy: {
      en: {
        meta: {
          title: 'Raíz: wine bar design concept | Zevu',
          description: 'A name, wine label and wine list for an imaginary natural wine bar, with three simple scores instead of tasting notes. A concept by Zevu.',
        },
        kind: 'Natural wine bar',
        facts: [['Place', 'Natural wine bar'], ['Designed', 'Name, label, wine list and website direction'], ['Status', 'Concept, an imaginary venue']],
        answer: 'Raíz is an imaginary natural wine bar. Zevu designed a wine list that scores every bottle for body, funk and fizz, so guests can choose without knowing the vocabulary.',
        hero: { ...raizHero, alt: 'Dark bar with warm hanging bulbs, a lit counter in red and cream tiles, and a guest seated in front of it' },
        cardPos: '50% 55%',
        blocks: [
          {
            type: 'website',
            title: 'Set three dials, get a bottle',
            body: 'The website asks what you feel like, not what you know. Guests set body, funk and fizz, and the closest bottle comes up, standing in the soil its grapes grew in.',
            cta: 'Open the Raíz website',
            ...shots('raiz', 'en', ['The Raíz website on a computer: three dials beside a wine bottle standing in granite soil', 'The Raíz website on a phone', 'The wine list, sorted by fizz, with body, funk and fizz scores for each wine']),
            detailTitle: 'The list sorts itself',
            detailBody: 'Eight wines, sorted by whatever matters to the person reading. Tap one and its bottle comes up.',
          },
          {
            type: 'label',
            title: 'Wine with dirt on it',
            body: 'Raíz means root. The label, the list and the website share one deep wine red and one gold, like a bottle seen in low light.',
            line: RAIZ_LINE,
            details: raizDetails,
          },
          {
            type: 'scores',
            title: 'Three scores instead of tasting notes',
            body: 'Each wine gets a score out of five.',
            columns: ['Wine', 'Region', 'Body', 'Funk', 'Fizz'],
            outOf: 'out of 5',
            wines: RAIZ_WINES,
          },
        ],
        takeaways: [
          'Find the question your staff answer every night, and let the menu answer it first.',
          'Use words your guests already know.',
          'Keep the scoring the same on paper and online.',
        ],
      },
      es: {
        meta: {
          title: 'Raíz: concepto de diseño para un bar de vinos | Zevu',
          description: 'Nombre, etiqueta y carta de vinos para un bar de vino natural imaginario, con tres puntuaciones sencillas en vez de notas de cata. Un concepto de Zevu.',
        },
        kind: 'Bar de vino natural',
        facts: [['Local', 'Bar de vino natural'], ['Qué diseñamos', 'Nombre, etiqueta, carta de vinos y dirección de la web'], ['Estado', 'Concepto, un local imaginario']],
        answer: 'Raíz es un bar de vino natural imaginario. Zevu diseñó una carta que puntúa el cuerpo, el funk y la burbuja de cada botella, para que cualquiera pueda elegir sin saber de vinos.',
        hero: { ...raizHero, alt: 'Bar en penumbra con bombillas cálidas, una barra iluminada de azulejos rojos y crema y un cliente sentado delante' },
        cardPos: '50% 55%',
        blocks: [
          {
            type: 'website',
            title: 'Tres puntuaciones y sale tu botella',
            body: 'La web pregunta qué te apetece, no cuánto sabes. El cliente marca cuerpo, funk y burbuja, y aparece la botella más cercana, plantada en el suelo donde crecieron sus uvas.',
            cta: 'Abrir la web de Raíz',
            ...shots('raiz', 'es', ['La web de Raíz en un ordenador: tres puntuaciones junto a una botella plantada en suelo de granito', 'La web de Raíz en un móvil', 'La carta de vinos ordenada por burbuja, con las puntuaciones de cada vino']),
            detailTitle: 'La carta se ordena sola',
            detailBody: 'Ocho vinos, ordenados por lo que le importa a quien lee. Toca uno y aparece su botella.',
          },
          {
            type: 'label',
            title: 'Vino con tierra',
            body: 'El nombre ya lo dice: de la raíz a la copa. La etiqueta, la carta y la web comparten un rojo vino profundo y un dorado, como una botella vista con poca luz.',
            line: RAIZ_LINE,
            details: raizDetails,
          },
          {
            type: 'scores',
            title: 'Tres puntuaciones en vez de notas de cata',
            body: 'Cada vino se puntúa del uno al cinco.',
            columns: ['Vino', 'Zona', 'Cuerpo', 'Funk', 'Burbuja'],
            outOf: 'de 5',
            wines: RAIZ_WINES,
          },
        ],
        takeaways: [
          'Busca la pregunta que tu equipo responde cada noche y haz que la carta la responda antes.',
          'Usa palabras que tus clientes ya conozcan.',
          'Usa las mismas puntuaciones en papel y en la web.',
        ],
      },
    },
  },
]

export const WORK_PATHS: Record<Locale, string> = { en: '/work', es: '/es/proyectos' }
export const casePath = (locale: Locale, slug: string) => `${WORK_PATHS[locale]}/${slug}`
export const findCase = (slug: string) => CASES.find(x => x.slug === slug)
export const caseForConcept = (key: ConceptKey) => CASES.find(x => x.concept === key)
export const shareImage = (slug: string) => `/work/${slug}-og.jpg`

/** [en, es] path pairs, for the language switch and the sitemap. */
export const WORK_PAIRS: [string, string][] = [
  [WORK_PATHS.en, WORK_PATHS.es],
  ...CASES.map(x => [casePath('en', x.slug), casePath('es', x.slug)] as [string, string]),
]

/** One sentence on a sector page that links to a case study. */
export const SECTOR_CASE: Record<Locale, Partial<Record<string, { slug: string; before: string; text: string; after: string }>>> = {
  en: {
    restaurants: { slug: 'ondina', before: 'To see how a name, a menu and a website can feel like one place, look at ', text: 'Ondina, our beach club concept', after: '.' },
    bars: { slug: 'raiz', before: 'To see how a wine list can help guests choose without asking, look at ', text: 'Raíz, our natural wine bar concept', after: '.' },
  },
  es: {
    restaurants: { slug: 'ondina', before: 'Si quieres ver cómo el nombre, la carta y la web pueden parecer un mismo lugar, mira ', text: 'Ondina, nuestro concepto de beach club', after: '.' },
    bars: { slug: 'raiz', before: 'Si quieres ver cómo una carta de vinos ayuda a elegir sin preguntar, mira ', text: 'Raíz, nuestro concepto de bar de vino natural', after: '.' },
  },
}
