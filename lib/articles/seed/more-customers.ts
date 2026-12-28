import type { Article } from '../types'

const group = 'more-customers'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const moreCustomers: Article[] = [
  {
    ...base,
    id: 'seed-more-customers-en',
    locale: 'en',
    slug: 'get-more-customers-restaurant',
    title: 'How to get more customers to your restaurant: the five levers that matter',
    metaTitle: 'How to Get More Customers to Your Restaurant',
    metaDescription: 'How to get more customers to your restaurant, bar or café in Spain: be found, be easy to choose, give a reason to come, bring guests back, stop losing bookings.',
    focusKeyword: 'get more customers',
    excerpt: 'More customers rarely comes from one big idea. It comes from five levers, and most places are weak on at least two. Here’s how to find yours and what to do about it.',
    publishAt: '2026-12-21T12:15:00.000Z',
    updatedAt: '2026-12-28T12:24:00.000Z',
    body: `
<p><strong>Short answer:</strong> to get more customers to a restaurant, bar or café, work on five levers in order: be found, be easy to choose, give people a reason to come, bring them back, and stop losing the bookings you already have. Most places are strong on one or two and quietly weak on the rest. Fixing the weakest lever usually brings the quickest gain.</p>

<h2>1. Be found</h2>
<p>Most new guests discover you on Google Maps, in search, or through someone else’s recommendation. If you don’t appear when someone nearby searches for what you serve, nothing else matters.</p>
<ul>
<li>A verified, complete Google listing with the right category. If you don’t appear at all, start with <a href="/blog/restaurant-not-showing-on-google-maps">why your restaurant isn’t showing on Google Maps</a>.</li>
<li>A steady flow of recent reviews. See <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a>.</li>
<li>Your details identical on Google, your website and social media.</li>
</ul>

<h2>2. Be easy to choose</h2>
<p>People compare two or three options in under a minute on their phone. The place that answers their questions fastest wins: what kind of food, how much, when you are open, and how to book.</p>
<ul>
<li>A website that loads fast on a phone, with the menu as a real page and prices visible</li>
<li>Booking in one tap, from your website, Google and Instagram</li>
<li>Spanish and English, at minimum</li>
</ul>
<p>Our guide to <a href="/blog/restaurant-website">what a restaurant website needs</a> covers this in detail, and another explains how to <a href="/blog/restaurant-instagram-bookings">turn Instagram followers into bookings</a>.</p>

<h2>3. Give people a reason to come</h2>
<p>Weekends often fill themselves. Quiet days and quiet months need a reason: a strong menú del día, one fixed weekly event, a seasonal menu. We collected ideas for a <a href="/blog/restaurant-empty-on-weekdays">restaurant that is empty on weekdays</a> and for the <a href="/blog/restaurant-low-season">low season</a>. If your area gets visitors, see how to <a href="/blog/attract-tourists-to-your-restaurant">attract tourists to your restaurant</a> as well.</p>

<h2>4. Bring them back</h2>
<p>A returning guest costs you nothing to find. Remember names, collect WhatsApp numbers with permission for a quick message on a quiet night, and make the next visit easy to book. Regulars also bring friends and write reviews.</p>

<h2>5. Stop losing the customers you already have</h2>
<ul>
<li>No-shows on busy nights. See <a href="/blog/reduce-restaurant-no-shows">how to reduce restaurant no-shows</a>.</li>
<li>Commissions on guests who already knew you. See <a href="/blog/restaurant-bookings-without-commission">bookings without commission</a>.</li>
<li>Wrong hours online, which send guests to a closed door and never back.</li>
</ul>

<h2>Where to start to get more customers</h2>
<p>Pick the lever where you are weakest, fix the two or three most obvious things, and measure for a month: covers per day, bookings by channel, and new reviews. Then move to the next lever.</p>
<p>If “easy to choose” is your weak lever, we can help quickly. Get a <a href="/demo">free demo of your new website within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'How can I get more customers to my restaurant?', a: 'Work on five levers: be found on Google, be easy to choose with a fast website and one-tap booking, give people a reason to come on quiet days, bring guests back, and stop losing bookings to no-shows and wrong information.' },
      { q: 'What is the quickest way to get more restaurant customers?', a: 'Usually fixing your Google listing and making booking easy. Many places lose guests simply because they don’t appear on Maps or because booking takes too many steps.' },
      { q: 'Do restaurants still need a website to get customers?', a: 'Yes. It is where Google, Instagram and booking links send people, and the place where they check the menu, prices and hours before they decide.' },
    ],
  },
  {
    ...base,
    id: 'seed-more-customers-es',
    locale: 'es',
    slug: 'conseguir-mas-clientes-restaurante',
    title: 'Cómo conseguir más clientes para tu restaurante: las cinco palancas que importan',
    metaTitle: 'Cómo conseguir más clientes para tu restaurante',
    metaDescription: 'Cómo conseguir más clientes para tu restaurante, bar o cafetería: que te encuentren, que sea fácil elegirte, darles un motivo, que vuelvan y no perder reservas.',
    focusKeyword: 'conseguir más clientes',
    excerpt: 'Conseguir más clientes casi nunca sale de una gran idea. Sale de cinco palancas, y la mayoría de locales flojea en al menos dos. Así encuentras las tuyas y qué hacer con ellas.',
    publishAt: '2026-12-21T12:21:00.000Z',
    updatedAt: '2026-12-28T12:24:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para conseguir más clientes en un restaurante, bar o cafetería, trabaja cinco palancas en orden: que te encuentren, que sea fácil elegirte, darles un motivo para venir, que vuelvan, y no perder las reservas que ya tienes. Casi todos los locales son fuertes en una o dos y flojos, sin darse cuenta, en el resto. Arreglar la palanca más débil suele dar el resultado más rápido.</p>

<h2>1. Que te encuentren</h2>
<p>La mayoría de clientes nuevos te descubren en Google Maps, en el buscador o por recomendación. Si no apareces cuando alguien cerca busca lo que sirves, lo demás da igual.</p>
<ul>
<li>Una ficha de Google verificada y completa, con la categoría correcta. Si no sales, empieza por <a href="/es/blog/restaurante-no-aparece-en-google-maps">por qué tu restaurante no aparece en Google Maps</a>.</li>
<li>Reseñas recientes y constantes. Mira <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a>.</li>
<li>Tus datos idénticos en Google, tu web y redes.</li>
</ul>

<h2>2. Que sea fácil elegirte</h2>
<p>La gente compara dos o tres opciones en menos de un minuto con el móvil. Gana el sitio que responde antes a sus preguntas: qué tipo de cocina, cuánto cuesta, cuándo abre y cómo se reserva.</p>
<ul>
<li>Una web que cargue rápido en el móvil, con la carta como página de verdad y los precios visibles</li>
<li>Reservar con un toque desde tu web, Google e Instagram</li>
<li>Español e inglés, como mínimo</li>
</ul>
<p>Nuestra guía sobre <a href="/es/blog/pagina-web-para-restaurante">qué necesita una página web para restaurante</a> lo explica en detalle, y en otra contamos cómo <a href="/es/blog/instagram-de-tu-restaurante-reservas">convertir seguidores de Instagram en reservas</a>.</p>

<h2>3. Dales un motivo para venir</h2>
<p>El fin de semana suele llenarse solo. Los días y meses flojos necesitan un motivo: un buen menú del día, un evento fijo cada semana, una carta de temporada. Reunimos ideas para un <a href="/es/blog/restaurante-vacio-entre-semana">restaurante vacío entre semana</a> y para el <a href="/es/blog/restaurante-en-temporada-baja">restaurante en temporada baja</a>. Si tu zona recibe visitantes, mira también cómo <a href="/es/blog/atraer-turistas-restaurante">atraer turistas a tu restaurante</a>.</p>

<h2>4. Haz que vuelvan</h2>
<p>Un cliente que repite no te cuesta nada encontrarlo. Recuerda nombres, guarda el WhatsApp de tus habituales con su permiso para avisar una noche floja, y pon fácil reservar la próxima visita. Los habituales además traen amigos y dejan reseñas.</p>

<h2>5. No pierdas los clientes que ya tienes</h2>
<ul>
<li>Los no-shows en las noches fuertes. Mira <a href="/es/blog/reducir-los-no-shows-restaurante">cómo reducir los no-shows</a>.</li>
<li>Las comisiones por clientes que ya te conocían. Mira <a href="/es/blog/reservas-sin-comision-restaurante">reservas sin comisión</a>.</li>
<li>Un horario equivocado online, que manda al cliente a la persiana bajada y no vuelve.</li>
</ul>

<h2>Por dónde empezar a conseguir más clientes</h2>
<p>Elige la palanca en la que estás más flojo, arregla las dos o tres cosas más evidentes y mide durante un mes: cubiertos por día, reservas por canal y reseñas nuevas. Después pasa a la siguiente.</p>
<p>Si tu palanca floja es “que sea fácil elegirte”, podemos ayudarte rápido. Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo puedo conseguir más clientes para mi restaurante?', a: 'Trabajando cinco palancas: que te encuentren en Google, que sea fácil elegirte con una web rápida y reserva con un toque, dar un motivo para venir los días flojos, hacer que los clientes vuelvan y no perder reservas por no-shows o datos equivocados.' },
      { q: '¿Cuál es la forma más rápida de conseguir clientes para un restaurante?', a: 'Normalmente, arreglar la ficha de Google y poner fácil la reserva. Muchos locales pierden clientes solo porque no aparecen en Maps o porque reservar lleva demasiados pasos.' },
      { q: '¿Sigue necesitando web un restaurante para conseguir clientes?', a: 'Sí. Es adonde envían a la gente Google, Instagram y los enlaces de reserva, y donde consultan carta, precios y horario antes de decidir.' },
    ],
  },
]
