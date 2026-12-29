import type { Locale } from '../types'

export type Soil = 'granite' | 'limestone' | 'slate' | 'volcanic' | 'chalk' | 'sand'
export interface Bottle {
  grape: string; region: string; soil: Soil
  /** Body, funk and fizz, 1 to 5. The first three match the wine list in the case study. */
  scores: [number, number, number]
  /** Colour of the bottle. */
  glass: string
  by: number; bottle: number
  note: Record<Locale, string>
}

export const BOTTLES: Bottle[] = [
  { grape: 'Garnacha de pie franco', region: 'Gredos', soil: 'granite', scores: [4, 2, 1], glass: '#1d2418', by: 6, bottle: 31, note: { en: 'Red fruit and mountain herbs. Ask for it with the cured beef.', es: 'Fruta roja y monte bajo. Pídela con la cecina.' } },
  { grape: 'Xarel·lo brisat', region: 'Penedès', soil: 'limestone', scores: [3, 4, 1], glass: '#8a5a1c', by: 6, bottle: 29, note: { en: 'White grapes left on their skins, so it drinks like a light red.', es: 'Uva blanca con sus pieles: se bebe como un tinto ligero.' } },
  { grape: 'Ancestral rosado', region: 'Jumilla', soil: 'limestone', scores: [2, 3, 5], glass: '#b5604f', by: 5, bottle: 26, note: { en: 'Pink, cloudy and loud. The one to start with.', es: 'Rosado, turbio y con mucha burbuja. Para empezar.' } },
  { grape: 'Mencía', region: 'Ribeira Sacra', soil: 'slate', scores: [2, 2, 1], glass: '#20261f', by: 6, bottle: 30, note: { en: 'Light and cool, from slopes too steep for a tractor.', es: 'Ligera y fresca, de laderas donde no entra un tractor.' } },
  { grape: 'Listán negro', region: 'Tenerife', soil: 'volcanic', scores: [3, 3, 1], glass: '#191b1a', by: 7, bottle: 34, note: { en: 'Smoke and pepper from volcanic ground.', es: 'Humo y pimienta de suelo volcánico.' } },
  { grape: 'Palomino', region: 'Cádiz', soil: 'chalk', scores: [2, 1, 1], glass: '#a99a58', by: 5, bottle: 24, note: { en: 'Dry, salty and simple. Good with anchovies.', es: 'Seco, salino y sencillo. Va bien con anchoas.' } },
  { grape: 'Monastrell', region: 'Alicante', soil: 'sand', scores: [5, 3, 1], glass: '#1a1a16', by: 6, bottle: 28, note: { en: 'Dark and generous. A winter wine, whatever the month.', es: 'Oscura y generosa. Vino de invierno en cualquier mes.' } },
  { grape: 'Macabeo ancestral', region: 'Conca de Barberà', soil: 'limestone', scores: [1, 2, 4], glass: '#9c9250', by: 5, bottle: 25, note: { en: 'Apple, bread and small bubbles.', es: 'Manzana, pan y burbuja fina.' } },
]

export interface RaizCopy {
  meta: { title: string; description: string }
  nav: { pick: string; list: string; room: string; table: string; reserve: string; main: string }
  pick: { title: string; body: string; dials: { name: string; low: string; high: string }[]; outOf: string; match: string; exact: string; glass: string; bottle: string; surprise: string; grown: string; soils: Record<Soil, string> }
  list: { title: string; body: string; sort: string; wine: string; show: string }
  room: { title: string; body: string; alt: string; food: string; plates: [string, number][]; hours: [string, string][] }
  table: { title: string; day: string; days: [string, string][]; people: string; time: string; cta: (n: number, day: string, t: string) => string; done: (n: number, day: string, t: string) => string; doneNote: string; again: string; more: string }
}

export const RAIZ: Record<Locale, RaizCopy> = {
  en: {
    meta: { title: 'Raíz, concept website for a wine bar | Zevu', description: 'A working concept website for Raíz, an imaginary natural wine bar. Set body, funk and fizz to find a bottle. Designed by Zevu.' },
    nav: { pick: 'Find a bottle', list: 'Wine list', room: 'The bar', table: 'Tables', reserve: 'Hold a table', main: 'Raíz' },
    pick: {
      title: 'What do you feel like?', body: 'Set the three dials. We bring the bottle.',
      dials: [{ name: 'Body', low: 'Light', high: 'Full' }, { name: 'Funk', low: 'Clean', high: 'Wild' }, { name: 'Fizz', low: 'Still', high: 'Lively' }],
      outOf: 'of 5', match: 'Closest bottle', exact: 'Your bottle', glass: 'a glass', bottle: 'a bottle', surprise: 'Surprise me', grown: 'Grown in',
      soils: { granite: 'granite', limestone: 'limestone', slate: 'slate', volcanic: 'volcanic rock', chalk: 'white chalk', sand: 'sand' },
    },
    list: { title: 'Everything open tonight', body: 'Eight wines, all by the glass. Sort by what matters to you.', sort: 'Sort by', wine: 'Wine', show: 'Show the bottle' },
    room: {
      title: 'Sit at the bar if you can', body: 'Twenty-two seats, one long counter and no wine exam. Tell us three numbers and we pour.', alt: 'The bar at night, with warm bulbs over a counter in red and cream tiles',
      food: 'Something to eat', plates: [['Bread and good butter', 4], ['Anchovies, two or ten', 6], ['Cured beef from León', 12], ['Goat’s cheese, honey', 9], ['Potato omelette, runny', 8]],
      hours: [['Tuesday to Thursday', '18.00 to 00.00'], ['Friday and Saturday', '18.00 to 01.00'], ['Sunday and Monday', 'Closed']],
    },
    table: {
      title: 'Hold a table', day: 'Day', days: [['Wed', 'Wednesday'], ['Thu', 'Thursday'], ['Fri', 'Friday'], ['Sat', 'Saturday']], people: 'People', time: 'Time',
      cta: (n, day, t) => `Hold a table for ${n}, ${day} ${t}`, done: (n, day, t) => `Table for ${n} held, ${day} at ${t}`,
      doneNote: 'Raíz is a concept, so nothing was really booked. On your website this would land in your inbox.', again: 'Change it', more: 'Half the seats are kept for people who just walk in.',
    },
  },
  es: {
    meta: { title: 'Raíz, web de concepto para un bar de vinos | Zevu', description: 'Una web de concepto que funciona, para Raíz, un bar de vino natural imaginario. Elige cuerpo, funk y burbuja y encuentra tu botella. Diseñada por Zevu.' },
    nav: { pick: 'Elige botella', list: 'Vinos', room: 'El bar', table: 'Mesas', reserve: 'Reservar mesa', main: 'Raíz' },
    pick: {
      title: '¿Qué te apetece?', body: 'Marca las tres puntuaciones y te sacamos la botella.',
      dials: [{ name: 'Cuerpo', low: 'Ligero', high: 'Potente' }, { name: 'Funk', low: 'Limpio', high: 'Salvaje' }, { name: 'Burbuja', low: 'Nada', high: 'Mucha' }],
      outOf: 'de 5', match: 'La botella más cercana', exact: 'Tu botella', glass: 'la copa', bottle: 'la botella', surprise: 'Sorpréndeme', grown: 'Suelo:',
      soils: { granite: 'granito', limestone: 'caliza', slate: 'pizarra', volcanic: 'roca volcánica', chalk: 'albariza', sand: 'arena' },
    },
    list: { title: 'Todo lo que hay abierto esta noche', body: 'Ocho vinos, todos por copas. Ordénalos por lo que te importa.', sort: 'Ordenar por', wine: 'Vino', show: 'Ver la botella' },
    room: {
      title: 'Si puedes, siéntate en la barra', body: 'Veintidós sitios, una barra larga y ningún examen de vinos. Dinos tres números y te servimos.', alt: 'El bar de noche, con bombillas cálidas sobre una barra de azulejos rojos y crema',
      food: 'Para picar', plates: [['Pan y buena mantequilla', 4], ['Anchoas, dos o diez', 6], ['Cecina de León', 12], ['Queso de cabra con miel', 9], ['Tortilla poco hecha', 8]],
      hours: [['Martes a jueves', 'De 18.00 a 00.00'], ['Viernes y sábado', 'De 18.00 a 01.00'], ['Domingo y lunes', 'Cerrado']],
    },
    table: {
      title: 'Reserva una mesa', day: 'Día', days: [['Mié', 'miércoles'], ['Jue', 'jueves'], ['Vie', 'viernes'], ['Sáb', 'sábado']], people: 'Personas', time: 'Hora',
      cta: (n, day, t) => `Reservar para ${n}, ${day} a las ${t}`, done: (n, day, t) => `Mesa para ${n}, ${day} a las ${t}`,
      doneNote: 'Raíz es un concepto, así que no se ha reservado nada. En tu web, la reserva llegaría a tu correo.', again: 'Cambiar', more: 'Guardamos la mitad de los sitios para quien entra sin reserva.',
    },
  },
}
