import type { Article } from '../types'

const group = 'group-bookings'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const groupBookings: Article[] = [
  {
    ...base,
    id: 'seed-group-bookings-en',
    locale: 'en',
    slug: 'restaurant-group-bookings',
    title: 'How to get more group bookings and company dinners all year',
    metaTitle: 'How to Get More Restaurant Group Bookings All Year',
    metaDescription: 'How to get more group bookings for your restaurant: birthdays, team lunches and company dinners, with set menus, a fast quote, a deposit and a group page.',
    focusKeyword: 'group bookings',
    excerpt: 'One group of twenty is worth more than ten tables of two, and it’s booked weeks ahead. Here’s how to win more of them, not just at Christmas.',
    publishAt: '2027-01-11T09:20:00.000Z',
    updatedAt: '2027-01-11T09:20:00.000Z',
    body: `
<p><strong>Short answer:</strong> to get more group bookings, make it obvious that you welcome groups, publish group menus with prices, answer enquiries the same day with a clear quote, and secure the booking with a deposit. Groups book with whoever replies first and makes it easy, and they book all year, not only for Christmas.</p>

<h2>Groups book all year</h2>
<ul>
<li>Birthdays, anniversaries and family celebrations</li>
<li>Team lunches, farewells and company dinners</li>
<li>Clubs, associations and language exchanges</li>
<li>Christenings, communions and post-wedding meals</li>
<li>Tour groups and incentive trips in tourist areas</li>
</ul>
<p>Company Christmas dinners are the biggest single season, and many are booked in September and October. If you want them, start promoting them then.</p>

<h2>Make groups feel welcome before they ask</h2>
<p>A group organiser is comparing several places at once. A dedicated “Groups and events” page on your website, with photos of the space set for a group, capacity, and two or three set menus with prices, answers most of their questions before they contact anyone. Many organisers simply pick the place that made it easiest. Add a few photos of past celebrations, with permission, so they can picture their own group there.</p>

<h2>Reply fast with a clear quote</h2>
<ul>
<li>A short group enquiry form: date, number of people, budget per person, occasion</li>
<li>A reply the same day with a menu, a price and the conditions</li>
<li>A named person who handles groups, so the organiser isn’t passed around</li>
</ul>

<h2>Protect the booking</h2>
<p>Ask for a deposit to confirm, set a date for final numbers, and state your cancellation policy clearly. It protects your biggest bookings from becoming your biggest losses. See <a href="/blog/reduce-restaurant-no-shows">how to reduce restaurant no-shows</a>.</p>

<h2>Use groups to fill quiet days</h2>
<p>Groups are often flexible about the day. A better price or a private area for a Tuesday or Wednesday booking fills nights that would otherwise be quiet. See <a href="/blog/restaurant-empty-on-weekdays">ideas for weekdays</a>.</p>
<h2>Group bookings checklist</h2>
<ul>
<li>A “Groups and events” page with photos, capacity and set menus with prices</li>
<li>A short enquiry form: date, guests, budget per person, occasion</li>
<li>A same-day reply with menu, price and conditions</li>
<li>One named person who handles groups</li>
<li>A deposit, a deadline for final numbers and a clear cancellation policy</li>
<li>Better conditions for groups on quiet weekdays</li>
<li>Company dinner menus promoted from September</li>
</ul>
<p>For more on taking bookings online, see <a href="/blog/more-online-bookings-restaurant">how to get more online bookings</a>. Want a website with a group page that sends you ready-to-quote enquiries? Get a <a href="/demo">free demo within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'How can my restaurant get more group bookings?', a: 'Show that you welcome groups with a dedicated page, publish group menus with prices, reply to enquiries the same day with a clear quote, and confirm with a deposit.' },
      { q: 'When do companies book Christmas dinners?', a: 'Many start looking in September and October, so that is the time to promote your company dinner menus.' },
      { q: 'Should restaurants ask for a deposit for group bookings?', a: 'Yes. A deposit, a deadline for final numbers and a clear cancellation policy protect you from losing a large booking at the last minute.' },
    ],
  },
  {
    ...base,
    id: 'seed-group-bookings-es',
    locale: 'es',
    slug: 'reservas-de-grupo-restaurante',
    title: 'Cómo conseguir más reservas de grupo y cenas de empresa todo el año',
    metaTitle: 'Cómo conseguir más reservas de grupo en tu restaurante',
    metaDescription: 'Cómo conseguir más reservas de grupo en tu restaurante: cumpleaños, comidas de equipo y cenas de empresa, con menús cerrados, presupuesto rápido y señal.',
    focusKeyword: 'reservas de grupo',
    excerpt: 'Un grupo de veinte vale más que diez mesas de dos, y se reserva con semanas de antelación. Así puedes conseguir más, no solo en Navidad.',
    publishAt: '2027-01-11T09:25:00.000Z',
    updatedAt: '2027-01-11T09:25:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para conseguir más reservas de grupo, deja claro que los grupos son bienvenidos, publica menús de grupo con precio, responde a las consultas el mismo día con un presupuesto claro y asegura la reserva con una señal. Los grupos reservan con quien contesta primero y se lo pone fácil, y reservan todo el año, no solo en Navidad.</p>

<h2>Los grupos reservan todo el año</h2>
<ul>
<li>Cumpleaños, aniversarios y celebraciones familiares</li>
<li>Comidas de equipo, despedidas y cenas de empresa</li>
<li>Clubes, asociaciones e intercambios de idiomas</li>
<li>Bautizos, comuniones y comidas de después de una boda</li>
<li>Grupos turísticos y viajes de empresa en zonas turísticas</li>
</ul>
<p>Las cenas de empresa de Navidad son la temporada más fuerte, y muchas se reservan en septiembre y octubre. Si las quieres, empieza a promocionarlas entonces.</p>

<h2>Que el grupo se sienta bienvenido antes de preguntar</h2>
<p>Quien organiza un grupo compara varios sitios a la vez. Una página de “Grupos y eventos” en tu web, con fotos del local preparado para un grupo, la capacidad y dos o tres menús cerrados con precio, responde a casi todas sus dudas antes de que escriba a nadie. Muchos organizadores eligen simplemente el sitio que se lo puso más fácil.</p>

<h2>Responde rápido con un presupuesto claro</h2>
<ul>
<li>Un formulario corto para grupos: fecha, número de personas, presupuesto por persona y motivo</li>
<li>Respuesta el mismo día con menú, precio y condiciones</li>
<li>Una persona concreta que lleva los grupos, para que el organizador no vaya de mano en mano</li>
</ul>

<h2>Protege la reserva</h2>
<p>Pide una señal para confirmar, fija una fecha para el número final de personas y explica tu política de cancelación con claridad. Así tus reservas más grandes no se convierten en tus mayores pérdidas. Mira <a href="/es/blog/reducir-los-no-shows-restaurante">cómo reducir los no-shows</a>.</p>

<h2>Usa los grupos para llenar días flojos</h2>
<p>Los grupos suelen ser flexibles con el día. Un precio mejor o una zona privada para un martes o un miércoles llena noches que si no estarían tranquilas. Mira <a href="/es/blog/restaurante-vacio-entre-semana">ideas para entre semana</a>.</p>
<h2>Lista para las reservas de grupo</h2>
<ul>
<li>Una página de “Grupos y eventos” con fotos, capacidad y menús con precio</li>
<li>Un formulario corto: fecha, personas, presupuesto por persona y motivo</li>
<li>Respuesta el mismo día con menú, precio y condiciones</li>
<li>Una persona concreta que lleva los grupos</li>
<li>Señal, fecha límite para el número final y política de cancelación clara</li>
<li>Mejores condiciones para grupos en días flojos</li>
<li>Menús de empresa promocionados desde septiembre</li>
</ul>
<p>Para más sobre reservas online, mira <a href="/es/blog/mas-reservas-online-restaurante">cómo conseguir más reservas online</a>. ¿Quieres una web con página de grupos que te mande consultas listas para presupuestar? Pide una <a href="/es/demo">demo gratis en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo puede mi restaurante conseguir más reservas de grupo?', a: 'Dejando claro que los grupos son bienvenidos con una página propia, publicando menús de grupo con precio, respondiendo el mismo día con un presupuesto claro y confirmando con una señal.' },
      { q: '¿Cuándo reservan las empresas las cenas de Navidad?', a: 'Muchas empiezan a buscar en septiembre y octubre, así que es el momento de promocionar tus menús de empresa.' },
      { q: '¿Deben pedir señal los restaurantes para las reservas de grupo?', a: 'Sí. Una señal, una fecha límite para el número final de personas y una política de cancelación clara te protegen de perder una reserva grande en el último momento.' },
    ],
  },
]
