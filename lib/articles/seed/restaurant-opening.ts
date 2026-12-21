import type { Article } from '../types'

const group = 'restaurant-opening'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const restaurantOpening: Article[] = [
  {
    ...base,
    id: 'seed-restaurant-opening-en',
    locale: 'en',
    slug: 'promote-restaurant-opening',
    title: 'How to promote a restaurant opening so you’re full from week one',
    metaTitle: 'How to Promote a Restaurant Opening: A Practical Plan',
    metaDescription: 'How to promote a restaurant opening: what to set up online before the doors open, how to run a soft opening, and how to turn first guests into reviews.',
    focusKeyword: 'restaurant opening',
    excerpt: 'The weeks before and after a restaurant opening decide how quickly you fill up. Here’s a practical plan, starting six weeks before the doors open.',
    publishAt: '2027-01-04T09:10:00.000Z',
    updatedAt: '2027-01-04T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> a successful restaurant opening starts online weeks before the doors open. Set up your Google listing and a simple website early, build a list of interested people, run a soft opening for neighbours, and ask your first guests for reviews. By opening day, people should already know your name.</p>

<h2>Six to four weeks before</h2>
<ul>
<li><strong>Google Business Profile:</strong> create and verify it early. Google lets new businesses add an opening date, so you can appear before you open.</li>
<li><strong>A simple website:</strong> name, concept, location, opening date and a way to sign up or pre-book. It doesn’t need the full menu yet.</li>
<li><strong>Instagram:</strong> show the work in progress, the team and the first dishes being tested.</li>
<li><strong>A list:</strong> collect emails or WhatsApp numbers from people who want to know when you open.</li>
</ul>

<h2>Two weeks before</h2>
<ul>
<li>Visit neighbouring shops, hotels and offices with an invitation card.</li>
<li>Contact local food writers and bloggers with a personal invitation, not a mass press release.</li>
<li>Open bookings for the first weeks on your website.</li>
</ul>

<h2>The soft opening</h2>
<p>A few days of reduced menu or invitation-only service lets the kitchen and the floor find their rhythm before the public judges you. Invite neighbours, friends and the people on your list. Ask for honest feedback in person, and fix what you hear.</p>

<h2>Opening week</h2>
<ul>
<li>Full menu live on your website as a real page, with prices and allergens</li>
<li>Exact hours on Google, including the first-week schedule</li>
<li>A QR code to leave a review on every bill, from day one</li>
<li>Stories every day: the first full service, the team, the dish people are ordering</li>
</ul>

<h2>The first month</h2>
<p>Early reviews shape how you appear for months. Ask every happy guest. Reply to every review, good or bad. See <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a> and <a href="/blog/reply-to-a-bad-review-restaurant">how to reply to a bad review</a>. And make booking easy from every channel, as explained in <a href="/blog/more-online-bookings-restaurant">how to get more online bookings</a>.</p>
<h2>Restaurant opening checklist</h2>
<ul>
<li>Google Business Profile created, verified and showing your opening date</li>
<li>A simple website live with concept, location and a sign-up or pre-booking</li>
<li>A list of interested people by email or WhatsApp</li>
<li>Invitations to neighbours, nearby businesses and local food writers</li>
<li>A soft opening to fix problems before the public arrives</li>
<li>Full menu, prices and allergens online on opening day</li>
<li>A review QR code on every bill from the first service</li>
</ul>
<p>Opening soon? We can have a demo of your website ready within 24 hours, so it’s live long before the doors open. Get a <a href="/demo">free demo</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'When should I start promoting my restaurant opening?', a: 'About six weeks before. That gives time to verify your Google listing, launch a simple website and build a list of people who want to know when you open.' },
      { q: 'Can my restaurant appear on Google before it opens?', a: 'Yes. Google Business Profile lets you add an opening date for a business that hasn’t opened yet.' },
      { q: 'Is a soft opening worth it?', a: 'Usually, yes. A few days of limited service lets the team find its rhythm and fix problems before public reviews start.' },
    ],
  },
  {
    ...base,
    id: 'seed-restaurant-opening-es',
    locale: 'es',
    slug: 'promocionar-la-apertura-de-tu-restaurante',
    title: 'Cómo promocionar la apertura de tu restaurante para llenar desde la primera semana',
    metaTitle: 'Cómo promocionar la apertura de tu restaurante',
    metaDescription: 'Cómo promocionar la apertura de un restaurante: qué preparar online antes de abrir, cómo hacer una apertura suave y cómo lograr las primeras reseñas.',
    focusKeyword: 'promocionar la apertura',
    excerpt: 'Las semanas antes y después de abrir deciden lo rápido que se llena un restaurante. Aquí tienes un plan práctico, empezando seis semanas antes de abrir las puertas.',
    publishAt: '2027-01-04T09:15:00.000Z',
    updatedAt: '2027-01-04T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para promocionar la apertura de un restaurante hay que empezar online semanas antes de abrir. Crea pronto tu ficha de Google y una web sencilla, reúne una lista de interesados, haz una apertura suave para los vecinos y pide reseña a tus primeros clientes. El día de la apertura, la gente ya debería conocer tu nombre.</p>

<h2>De seis a cuatro semanas antes</h2>
<ul>
<li><strong>Perfil de Empresa en Google:</strong> créalo y verifícalo pronto. Google permite a los negocios nuevos indicar una fecha de apertura, así que puedes aparecer antes de abrir.</li>
<li><strong>Una web sencilla:</strong> nombre, concepto, ubicación, fecha de apertura y una forma de apuntarse o reservar. Aún no hace falta la carta completa.</li>
<li><strong>Instagram:</strong> enseña la obra, el equipo y los primeros platos en pruebas.</li>
<li><strong>Una lista:</strong> recoge emails o números de WhatsApp de quien quiera saber cuándo abres.</li>
</ul>

<h2>Dos semanas antes</h2>
<ul>
<li>Visita comercios, hoteles y oficinas cercanas con una tarjeta de invitación.</li>
<li>Escribe a periodistas y blogueros gastronómicos locales con una invitación personal, no con una nota de prensa masiva.</li>
<li>Abre las reservas de las primeras semanas en tu web.</li>
</ul>

<h2>La apertura suave</h2>
<p>Unos días con carta reducida o solo con invitación permiten que cocina y sala cojan ritmo antes de que el público te juzgue. Invita a vecinos, amigos y a tu lista. Pide opiniones sinceras en persona y arregla lo que oigas.</p>

<h2>La semana de apertura</h2>
<ul>
<li>La carta completa en tu web como página de verdad, con precios y alérgenos</li>
<li>Horario exacto en Google, incluido el de la primera semana</li>
<li>Un QR para dejar reseña en cada cuenta, desde el primer día</li>
<li>Historias cada día: el primer servicio completo, el equipo, el plato que más se pide</li>
</ul>

<h2>El primer mes</h2>
<p>Las primeras reseñas marcan cómo apareces durante meses. Pide reseña a cada cliente contento y responde a todas, buenas o malas. Mira <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a> y <a href="/es/blog/responder-a-una-mala-resena">cómo responder a una mala reseña</a>. Y pon fácil reservar desde todos los canales, como explicamos en <a href="/es/blog/mas-reservas-online-restaurante">cómo conseguir más reservas online</a>.</p>
<h2>Lista para promocionar la apertura</h2>
<ul>
<li>Perfil de Empresa en Google creado, verificado y con la fecha de apertura</li>
<li>Una web sencilla online con concepto, ubicación y forma de apuntarse o reservar</li>
<li>Una lista de interesados por email o WhatsApp</li>
<li>Invitaciones a vecinos, negocios cercanos y periodistas gastronómicos locales</li>
<li>Una apertura suave para arreglar problemas antes de abrir al público</li>
<li>Carta completa, precios y alérgenos online el día de la apertura</li>
<li>Un QR para reseñas en cada cuenta desde el primer servicio</li>
</ul>
<p>¿Vas a abrir pronto? Podemos tener una demo de tu web en 24 horas, para que esté online mucho antes de abrir. Pide una <a href="/es/demo">demo gratis</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cuándo debo empezar a promocionar la apertura de mi restaurante?', a: 'Unas seis semanas antes. Da tiempo a verificar la ficha de Google, lanzar una web sencilla y reunir una lista de gente que quiere saber cuándo abres.' },
      { q: '¿Puede aparecer mi restaurante en Google antes de abrir?', a: 'Sí. El Perfil de Empresa de Google permite indicar una fecha de apertura para un negocio que aún no ha abierto.' },
      { q: '¿Merece la pena una apertura suave?', a: 'Normalmente sí. Unos días de servicio limitado permiten al equipo coger ritmo y arreglar problemas antes de que lleguen las reseñas públicas.' },
    ],
  },
]
