import type { Article } from '../types'

const group = 'coffee-shop-customers'
const base = { group, sector: 'coffee-shops' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const coffeeShopCustomers: Article[] = [
  {
    ...base,
    id: 'seed-coffee-shop-customers-en',
    locale: 'en',
    slug: 'get-more-coffee-shop-customers',
    title: 'How to get more coffee shop customers (and keep them coming back)',
    metaTitle: 'How to Get More Coffee Shop Customers',
    metaDescription: 'How to get more coffee shop customers: win the morning routine, fill the afternoon, be found on Google Maps and turn first visits into daily habits.',
    focusKeyword: 'more coffee shop customers',
    excerpt: 'A coffee shop lives on habits. Here’s how to become part of more people’s mornings, fill the quiet afternoon, and make sure new people nearby can find you.',
    publishAt: '2026-12-31T09:10:00.000Z',
    updatedAt: '2026-12-31T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> to get more coffee shop customers, win a daily habit rather than a single visit. Be fast and reliable in the morning, give people a reason to come in the quiet afternoon, show up on Google Maps when someone nearby searches “coffee”, and reward the regulars who already love you.</p>

<h2>Win the morning</h2>
<p>For many coffee shops, the morning rush is the business. Speed and consistency matter more than anything clever: the same good coffee, quickly, every day. Let regulars order ahead by WhatsApp or online, and know their usual. A queue that moves is itself an advert: people walking past see a place that is busy and efficient, and they come back tomorrow to try it.</p>

<h2>Fill the afternoon</h2>
<ul>
<li>Brunch or lunch that is worth a detour</li>
<li>Homemade cakes with a daily special</li>
<li>Space and Wi-Fi for remote workers, with a fair rule on how long a coffee lasts</li>
<li>A small event: latte art workshop, cupping, book club</li>
</ul>

<h2>Be found by people nearby</h2>
<p>People search “coffee near me”, “brunch” or “specialty coffee” on Google Maps when they are already close. A complete listing with the right category, recent photos, your menu and exact hours wins those moments. Reviews matter just as much: see <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a>.</p>

<h2>Show what makes you different</h2>
<p>Your beans, your milk alternatives, your gluten-free cake, your terrace. Put it on your menu, your website and your listing, in words people search for. That is how Google learns that you serve flat whites, oat milk or vegan brunch.</p>

<h2>Turn first visits into habits</h2>
<ul>
<li>A simple loyalty card, physical or digital</li>
<li>Remember names and usual orders</li>
<li>A reason to come back this week: “new cake on Thursday”</li>
</ul>
<p>Our guide to <a href="/blog/coffee-shop-website">what a coffee shop website needs</a> covers the online side in more detail.</p>
<h2>More coffee shop customers: a checklist</h2>
<ul>
<li>Morning service fast and consistent, with order-ahead for regulars</li>
<li>One reason to come in the afternoon: brunch, cake, a small event</li>
<li>Google listing with the right category, recent photos and your menu</li>
<li>What makes you different written in the words people search for</li>
<li>A review QR code on the counter</li>
<li>A simple loyalty card and a reason to come back this week</li>
<li>Opening hours identical on Google, Instagram and your website</li>
</ul>
<p>Want to see a website that shows your menu, your hours and your story the way your regulars see you? Get a <a href="/demo">free demo within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'How can a coffee shop get more customers?', a: 'Be fast and consistent in the morning, give people a reason to come in the afternoon, keep your Google listing complete with photos and menu, collect reviews, and reward regulars.' },
      { q: 'What do coffee shop customers search for?', a: 'Often “coffee near me”, “brunch”, “specialty coffee” or specific needs like oat milk or gluten-free cake. Mention those on your menu, website and Google listing.' },
      { q: 'Do loyalty cards work for coffee shops?', a: 'Yes, simple ones do. They give regulars a small reason to choose you over the place next door every day.' },
    ],
  },
  {
    ...base,
    id: 'seed-coffee-shop-customers-es',
    locale: 'es',
    slug: 'mas-clientes-en-tu-cafeteria',
    title: 'Cómo conseguir más clientes en tu cafetería (y que vuelvan)',
    metaTitle: 'Cómo conseguir más clientes en tu cafetería',
    metaDescription: 'Cómo conseguir más clientes en tu cafetería: ganarte la rutina de la mañana, llenar la tarde, aparecer en Google Maps y convertir la primera visita en hábito.',
    focusKeyword: 'más clientes en tu cafetería',
    excerpt: 'Una cafetería vive de costumbres. Así puedes formar parte de las mañanas de más gente, llenar la tarde tranquila y que te encuentre quien está cerca.',
    publishAt: '2026-12-31T09:15:00.000Z',
    updatedAt: '2026-12-31T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para conseguir más clientes en tu cafetería, gánate una costumbre diaria, no una visita suelta. Sé rápido y constante por la mañana, da un motivo para venir por la tarde, aparece en Google Maps cuando alguien cerca busca “café” y cuida a los habituales que ya te quieren.</p>

<h2>Gánate la mañana</h2>
<p>Para muchas cafeterías, la hora punta de la mañana es el negocio. La rapidez y la constancia importan más que cualquier idea brillante: el mismo buen café, rápido, cada día. Deja que los habituales pidan por WhatsApp u online y recuerda lo de siempre.</p>

<h2>Llena la tarde</h2>
<ul>
<li>Un brunch o una comida por los que merezca la pena desviarse</li>
<li>Tartas caseras con una especial del día</li>
<li>Espacio y wifi para quien teletrabaja, con una norma justa sobre cuánto dura un café</li>
<li>Un pequeño evento: taller de latte art, cata de café, club de lectura</li>
</ul>

<h2>Que te encuentre quien está cerca</h2>
<p>La gente busca “café cerca de mí”, “brunch” o “café de especialidad” en Google Maps cuando ya está cerca. Una ficha completa con la categoría correcta, fotos recientes, tu carta y el horario exacto gana esos momentos. Las reseñas importan igual: mira <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a>.</p>

<h2>Enseña lo que te hace distinto</h2>
<p>Tu café, tus bebidas vegetales, tu tarta sin gluten, tu terraza. Ponlo en la carta, en tu web y en tu ficha, con las palabras que la gente busca. Así aprende Google que sirves flat white, leche de avena o brunch vegano.</p>

<h2>Convierte la primera visita en costumbre</h2>
<ul>
<li>Una tarjeta de fidelidad sencilla, física o digital</li>
<li>Recordar nombres y pedidos habituales</li>
<li>Un motivo para volver esta semana: “tarta nueva el jueves”</li>
</ul>
<p>Nuestra guía sobre <a href="/es/blog/web-para-cafeteria">qué necesita la web de una cafetería</a> explica la parte online en detalle.</p>
<h2>Más clientes en tu cafetería: lista rápida</h2>
<ul>
<li>Servicio de mañana rápido y constante, con pedido anticipado para habituales</li>
<li>Un motivo para venir por la tarde: brunch, tarta, un pequeño evento</li>
<li>Ficha de Google con la categoría correcta, fotos recientes y tu carta</li>
<li>Lo que te hace distinto escrito con las palabras que la gente busca</li>
<li>Un QR para reseñas en la barra</li>
<li>Una tarjeta de fidelidad sencilla y un motivo para volver esta semana</li>
<li>El horario idéntico en Google, Instagram y tu web</li>
</ul>
<p>¿Quieres ver una web que enseñe tu carta, tu horario y tu historia como te ven tus habituales? Pide una <a href="/es/demo">demo gratis en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo puede una cafetería conseguir más clientes?', a: 'Siendo rápida y constante por la mañana, dando un motivo para venir por la tarde, manteniendo la ficha de Google completa con fotos y carta, consiguiendo reseñas y cuidando a los habituales.' },
      { q: '¿Qué buscan los clientes de una cafetería?', a: 'A menudo “café cerca de mí”, “brunch”, “café de especialidad” o necesidades concretas como leche de avena o tarta sin gluten. Menciónalo en tu carta, tu web y tu ficha de Google.' },
      { q: '¿Funcionan las tarjetas de fidelidad en una cafetería?', a: 'Sí, las sencillas. Dan al habitual un pequeño motivo para elegirte cada día frente al local de al lado.' },
    ],
  },
]
