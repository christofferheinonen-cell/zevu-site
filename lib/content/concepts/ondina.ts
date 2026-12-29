import type { Locale } from '../types'

export type Allergen = 'fish' | 'molluscs' | 'gluten' | 'sulphites'
export interface SiteDish { en: string; es: string; price: number; allergens: Allergen[] }

export const GRILL: SiteDish[] = [
  { en: 'Sardines', es: 'Espeto de sardinas', price: 9, allergens: ['fish'] },
  { en: 'Octopus, paprika, potato', es: 'Pulpo a la brasa', price: 18, allergens: ['molluscs'] },
  { en: 'Whole sea bass', es: 'Lubina entera', price: 26, allergens: ['fish'] },
]
export const TABLE: SiteDish[] = [
  { en: 'Tomatoes, olive oil, salt', es: 'Tomate aliñado', price: 8, allergens: [] },
  { en: 'Fried anchovies', es: 'Boquerones fritos', price: 11, allergens: ['fish', 'gluten'] },
]
export const DRINKS: SiteDish[] = [
  { en: 'Cold beer', es: 'Caña', price: 3, allergens: ['gluten'] },
  { en: 'Red wine and lemon', es: 'Tinto de verano', price: 5, allergens: ['sulphites'] },
  { en: 'White wine from Málaga', es: 'Blanco de Málaga', price: 6, allergens: ['sulphites'] },
  { en: 'Fresh lemonade', es: 'Limonada casera', price: 4, allergens: [] },
]

/** Price for two beds and an umbrella, by row, for a full day and for the afternoon. */
export const ROWS = [
  { id: 'A', beds: 6, day: 48, late: 32 },
  { id: 'B', beds: 7, day: 36, late: 24 },
  { id: 'C', beds: 6, day: 28, late: 18 },
] as const
/** Umbrellas that are already taken, per day. */
export const TAKEN: string[][] = [
  ['A1', 'A4', 'B3', 'C6'],
  ['A1', 'A2', 'A5', 'B2', 'B3', 'B6', 'C1', 'C4'],
  ['A1', 'A2', 'A4', 'A5', 'A6', 'B1', 'B3', 'B4', 'B7', 'C2', 'C3', 'C5'],
  ['A2', 'A3', 'A6', 'B1', 'B4', 'B5', 'C5'],
]

export interface OndinaCopy {
  meta: { title: string; description: string }
  nav: { beds: string; menu: string; day: string; find: string; reserve: string; main: string }
  hero: { line: string; body: string; cta: string; menu: string; alt: string }
  beds: {
    title: string; body: string; day: string; days: [string, string][]; time: string; full: string; late: string
    sea: string; bar: string; free: string; taken: string; yours: string; umbrella: string; row: string[]
    empty: string; two: string; total: string; reserve: (ids: string) => string
    done: (ids: string, day: string) => string; doneNote: string; again: string; limit: string
  }
  menu: { title: string; body: string; grill: string; table: string; drinks: string; allergens: string; none: string; names: Record<Allergen, string> }
  day: { title: string; items: [string, string][]; alt: string; groupTitle: string; group: string }
  find: { title: string; rows: [string, string][]; }
}

export const ONDINA: Record<Locale, OndinaCopy> = {
  en: {
    meta: { title: 'Ondina, concept website for a beach club | Zevu', description: 'A working concept website for Ondina, an imaginary beach club. Pick an umbrella on the beach plan and read the menu. Designed by Zevu.' },
    nav: { beds: 'Beds', menu: 'Menu', day: 'The day', find: 'Find us', reserve: 'Reserve a bed', main: 'Ondina' },
    hero: { line: 'A bed, a swim and lunch off the grill.', body: 'On the sand, Costa del Sol. Every day from April to October, 10.00 until sunset.', cta: 'Choose your umbrella', menu: 'See the menu', alt: 'The beach from above: green water, pale sand and a row of orange umbrellas' },
    beds: {
      title: 'Choose your umbrella', body: 'Two beds under each one. The front row is a few steps from the water, the back row is closest to the bar.',
      day: 'Day', days: [['Thu', 'Thursday'], ['Fri', 'Friday'], ['Sat', 'Saturday'], ['Sun', 'Sunday']], time: 'Time', full: 'All day', late: 'From 15.00',
      sea: 'Sea', bar: 'Bar and kitchen', free: 'Free', taken: 'Taken', yours: 'Yours', umbrella: 'Umbrella', row: ['Front row', 'Middle row', 'Back row'],
      empty: 'Tap an open umbrella to pick it.', two: 'two beds', total: 'Total', reserve: ids => `Reserve ${ids}`,
      done: (ids, day) => `${ids} reserved for ${day}`, doneNote: 'Ondina is a concept, so nothing was really booked. On your website this would land in your inbox.', again: 'Choose again', limit: 'Up to three umbrellas online. For more, ask at the bar.',
    },
    menu: {
      title: 'Lunch, as short as it should be', body: 'Whatever the boats bring in goes on the grill at one o’clock.', grill: 'From the grill', table: 'For the table', drinks: 'To drink',
      allergens: 'Show allergens', none: 'No listed allergens', names: { fish: 'Fish', molluscs: 'Molluscs', gluten: 'Gluten', sulphites: 'Sulphites' },
    },
    day: {
      title: 'The day at Ondina', alt: 'The terrace, with woven armchairs beside the pool and the bay behind',
      items: [['10.00', 'Beds open. Coffee at the bar.'], ['13.00', 'The grill is lit. Lunch until five.'], ['17.00', 'The sun moves round to the terrace.'], ['Sunset', 'Last drinks, then we fold the umbrellas.']],
      groupTitle: 'Eight or more?', group: 'We set one long table on the terrace and grill the fish whole. Ask at the bar the day before.',
    },
    find: { title: 'Follow the boardwalk to the end', rows: [['Open', 'April to October, 10.00 until sunset'], ['Kitchen', '13.00 to 17.00'], ['Parking', 'Free, behind the pines'], ['Dogs', 'Welcome in the back row']] },
  },
  es: {
    meta: { title: 'Ondina, web de concepto para un beach club | Zevu', description: 'Una web de concepto que funciona, para Ondina, un beach club imaginario. Elige sombrilla en el plano de la playa y consulta la carta. Diseñada por Zevu.' },
    nav: { beds: 'Hamacas', menu: 'Carta', day: 'El día', find: 'Cómo llegar', reserve: 'Reservar hamaca', main: 'Ondina' },
    hero: { line: 'Una hamaca, un baño y comida a la brasa.', body: 'En la arena, Costa del Sol. Todos los días de abril a octubre, desde las 10.00 hasta la puesta de sol.', cta: 'Elige tu sombrilla', menu: 'Ver la carta', alt: 'La playa desde arriba: agua verde, arena clara y una fila de sombrillas naranjas' },
    beds: {
      title: 'Elige tu sombrilla', body: 'Dos hamacas bajo cada una. La primera fila está a unos pasos del agua; la última, al lado de la barra.',
      day: 'Día', days: [['Jue', 'el jueves'], ['Vie', 'el viernes'], ['Sáb', 'el sábado'], ['Dom', 'el domingo']], time: 'Horario', full: 'Todo el día', late: 'Desde las 15.00',
      sea: 'Mar', bar: 'Barra y cocina', free: 'Libre', taken: 'Ocupada', yours: 'La tuya', umbrella: 'Sombrilla', row: ['Primera fila', 'Fila central', 'Última fila'],
      empty: 'Toca una sombrilla abierta para elegirla.', two: 'dos hamacas', total: 'Total', reserve: ids => `Reservar ${ids}`,
      done: (ids, day) => `${ids}: reserva hecha para ${day}`, doneNote: 'Ondina es un concepto, así que no se ha reservado nada. En tu web, la reserva llegaría a tu correo.', again: 'Elegir otra vez', limit: 'Hasta tres sombrillas por internet. Si necesitas más, pregunta en la barra.',
    },
    menu: {
      title: 'Una carta corta, como debe ser', body: 'Lo que traen las barcas va a la brasa a la una.', grill: 'De la brasa', table: 'Para compartir', drinks: 'Para beber',
      allergens: 'Mostrar alérgenos', none: 'Sin alérgenos declarados', names: { fish: 'Pescado', molluscs: 'Moluscos', gluten: 'Gluten', sulphites: 'Sulfitos' },
    },
    day: {
      title: 'Un día en Ondina', alt: 'La terraza, con sillones trenzados junto a la piscina y la bahía al fondo',
      items: [['10.00', 'Abrimos las hamacas. Café en la barra.'], ['13.00', 'Encendemos la brasa. Comidas hasta las cinco.'], ['17.00', 'El sol llega a la terraza.'], ['Ocaso', 'La última copa y cerramos las sombrillas.']],
      groupTitle: '¿Sois ocho o más?', group: 'Montamos una mesa larga en la terraza y hacemos el pescado entero a la brasa. Avísanos en la barra el día antes.',
    },
    find: { title: 'Sigue la pasarela hasta el final', rows: [['Abierto', 'De abril a octubre, de 10.00 a la puesta de sol'], ['Cocina', 'De 13.00 a 17.00'], ['Aparcamiento', 'Gratis, detrás de los pinos'], ['Perros', 'Bienvenidos en la última fila']] },
  },
}
