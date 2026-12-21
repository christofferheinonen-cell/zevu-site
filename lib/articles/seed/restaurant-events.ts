import type { Article } from '../types'

const group = 'restaurant-events'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const restaurantEvents: Article[] = [
  {
    ...base,
    id: 'seed-restaurant-events-en',
    locale: 'en',
    slug: 'restaurant-events-ideas',
    title: 'Restaurant events that fill tables: tastings, live music and brunch',
    metaTitle: 'Restaurant Events That Fill Tables: Ideas That Work',
    metaDescription: 'Restaurant events that bring guests in: which formats work, how to price them, how to take bookings, and how to promote them so they actually sell out.',
    focusKeyword: 'restaurant events',
    excerpt: 'A good event fills a quiet night and gives people a story to tell. A badly promoted one fills a WhatsApp group with apologies. Here’s how to run restaurant events that sell.',
    publishAt: '2027-01-04T09:20:00.000Z',
    updatedAt: '2027-01-04T09:20:00.000Z',
    body: `
<p><strong>Short answer:</strong> restaurant events work when they are easy to understand, happen regularly, can be booked in advance, and are promoted where guests decide: Google, Instagram and your website. Choose one or two formats that suit your place, run them on a fixed calendar, and sell places ahead so you know how many to cook for.</p>

<h2>Formats that work</h2>
<ul>
<li><strong>Wine, vermouth or beer tastings</strong> with a producer, a set menu and limited seats</li>
<li><strong>Live music</strong> on a fixed weeknight, acoustic rather than loud</li>
<li><strong>Weekend brunch</strong>, which brings a different crowd from dinner</li>
<li><strong>Chef’s table or pairing dinners</strong> for guests who want something special</li>
<li><strong>Seasonal moments:</strong> calçotada, matanza, a summer terrace opening</li>
<li><strong>Cooking classes</strong> on a quiet afternoon</li>
</ul>

<h2>Price for certainty</h2>
<p>A fixed price per person, paid or guaranteed in advance, protects you from empty seats and makes the event easier to sell. People decide faster when they know exactly what they get: “four courses, four wines, 55 € per person”.</p>

<h2>Make booking simple</h2>
<p>Each event should have its own page or section on your website with the date, what’s included, the price and a booking button. A booking link that works on a phone sells more seats than “send us a message”. See <a href="/blog/more-online-bookings-restaurant">how to get more online bookings</a>.</p>

<h2>Promote it properly</h2>
<ul>
<li>Announce it two to three weeks ahead, then remind people the week before and on the day</li>
<li>Add it as a post on your Google listing</li>
<li>Put it on your website’s homepage while seats are available</li>
<li>Message regulars directly, with their permission</li>
<li>Partner with the producer or musician, who will promote it to their own audience</li>
</ul>

<h2>Repeat what works</h2>
<p>Run a format at least three times before judging it. Keep a simple note of bookings, revenue and how people heard about it. The best events become part of your identity. For more ways to fill quiet periods, see <a href="/blog/restaurant-empty-on-weekdays">ideas for weekdays</a> and the <a href="/blog/restaurant-low-season">low season</a>.</p>
<h2>Restaurant events checklist</h2>
<ul>
<li>One or two formats that suit your place and your guests</li>
<li>A fixed calendar, announced weeks ahead</li>
<li>A clear price per person, paid or guaranteed in advance</li>
<li>A page on your website for each event, with a booking button</li>
<li>Posts on Google, stories on Instagram and a message to regulars</li>
<li>A partner who promotes it to their own audience</li>
<li>Bookings and revenue noted, so you know what to repeat</li>
</ul>
<p>Want an events section on your website that sells seats while you cook? Get a <a href="/demo">free demo within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'What events can a restaurant run to attract customers?', a: 'Tastings, live music on a fixed night, weekend brunch, pairing dinners, seasonal events and cooking classes are common formats that work well.' },
      { q: 'Should restaurant events be paid in advance?', a: 'For tastings and special dinners, yes, or at least guaranteed. It protects you from empty seats and helps you plan the kitchen.' },
      { q: 'How far ahead should I promote a restaurant event?', a: 'Two to three weeks ahead, with reminders the week before and on the day.' },
    ],
  },
  {
    ...base,
    id: 'seed-restaurant-events-es',
    locale: 'es',
    slug: 'eventos-en-tu-restaurante',
    title: 'Eventos en tu restaurante que llenan mesas: catas, música en directo y brunch',
    metaTitle: 'Eventos en tu restaurante que llenan mesas',
    metaDescription: 'Eventos en tu restaurante que atraen clientes: qué formatos funcionan, cómo ponerles precio, cómo recibir reservas y cómo promocionarlos para llenarlos.',
    focusKeyword: 'eventos en tu restaurante',
    excerpt: 'Un buen evento llena una noche floja y da a la gente algo que contar. Uno mal promocionado llena un grupo de WhatsApp de disculpas. Así se organizan eventos que se venden.',
    publishAt: '2027-01-04T09:25:00.000Z',
    updatedAt: '2027-01-04T09:25:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> los eventos en tu restaurante funcionan cuando se entienden fácil, se repiten, se pueden reservar con antelación y se anuncian donde el cliente decide: Google, Instagram y tu web. Elige uno o dos formatos que encajen con tu local, sigue un calendario fijo y vende las plazas antes, para saber para cuántos cocinar.</p>

<h2>Formatos que funcionan</h2>
<ul>
<li><strong>Catas de vino, vermut o cerveza</strong> con un productor, un menú cerrado y plazas limitadas</li>
<li><strong>Música en directo</strong> un día fijo entre semana, mejor acústica que alta</li>
<li><strong>Brunch de fin de semana</strong>, que trae un público distinto al de la cena</li>
<li><strong>Mesa del chef o cenas maridaje</strong> para quien busca algo especial</li>
<li><strong>Momentos de temporada:</strong> calçotada, matanza, la apertura de la terraza en verano</li>
<li><strong>Clases de cocina</strong> una tarde tranquila</li>
</ul>

<h2>Precio cerrado, para tener certeza</h2>
<p>Un precio fijo por persona, pagado o garantizado por adelantado, te protege de las sillas vacías y hace el evento más fácil de vender. La gente decide antes cuando sabe exactamente qué recibe: “cuatro platos, cuatro vinos, 55 € por persona”.</p>

<h2>Pon fácil reservar</h2>
<p>Cada evento debería tener su página o su sección en tu web con la fecha, qué incluye, el precio y un botón de reservar. Un enlace de reserva que funciona en el móvil vende más plazas que un “escríbenos”. Mira <a href="/es/blog/mas-reservas-online-restaurante">cómo conseguir más reservas online</a>.</p>

<h2>Promociónalo bien</h2>
<ul>
<li>Anúncialo con dos o tres semanas de antelación y recuérdalo la semana antes y el mismo día</li>
<li>Añádelo como publicación en tu ficha de Google</li>
<li>Ponlo en la portada de tu web mientras queden plazas</li>
<li>Escribe directamente a tus habituales, con su permiso</li>
<li>Colabora con el productor o el músico, que lo moverá entre su propio público</li>
</ul>

<h2>Repite lo que funciona</h2>
<p>Haz un formato al menos tres veces antes de juzgarlo. Apunta reservas, ingresos y cómo se enteró la gente. Los mejores eventos acaban siendo parte de tu identidad. Para más formas de llenar los momentos flojos, mira <a href="/es/blog/restaurante-vacio-entre-semana">ideas para entre semana</a> y la <a href="/es/blog/restaurante-en-temporada-baja">temporada baja</a>.</p>
<h2>Lista para los eventos en tu restaurante</h2>
<ul>
<li>Uno o dos formatos que encajen con tu local y tus clientes</li>
<li>Un calendario fijo, anunciado con semanas de antelación</li>
<li>Un precio claro por persona, pagado o garantizado antes</li>
<li>Una página en tu web para cada evento, con botón de reservar</li>
<li>Publicaciones en Google, historias en Instagram y un mensaje a los habituales</li>
<li>Un colaborador que lo mueva entre su propio público</li>
<li>Reservas e ingresos apuntados, para saber qué repetir</li>
</ul>
<p>¿Quieres una sección de eventos en tu web que venda plazas mientras tú cocinas? Pide una <a href="/es/demo">demo gratis en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Qué eventos puede hacer un restaurante para atraer clientes?', a: 'Catas, música en directo un día fijo, brunch de fin de semana, cenas maridaje, eventos de temporada y clases de cocina son formatos habituales que funcionan.' },
      { q: '¿Los eventos de un restaurante se deben pagar por adelantado?', a: 'Las catas y cenas especiales, sí, o al menos garantizarse. Te protege de sillas vacías y te ayuda a planificar la cocina.' },
      { q: '¿Con cuánta antelación debo anunciar un evento?', a: 'Con dos o tres semanas, con recordatorios la semana antes y el mismo día.' },
    ],
  },
]
