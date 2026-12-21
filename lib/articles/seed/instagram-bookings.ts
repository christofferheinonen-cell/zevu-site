import type { Article } from '../types'

const group = 'instagram-bookings'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const instagramBookings: Article[] = [
  {
    ...base,
    id: 'seed-instagram-bookings-en',
    locale: 'en',
    slug: 'restaurant-instagram-bookings',
    title: 'Your restaurant Instagram has followers but no bookings? Here’s what’s missing',
    metaTitle: 'Restaurant Instagram With Followers but No Bookings?',
    metaDescription: 'Why your restaurant Instagram gets likes but not bookings, and how to fix it: the link in bio, booking buttons, practical posts, fast replies, a real website.',
    focusKeyword: 'restaurant Instagram',
    excerpt: 'Likes feel good, but they don’t fill tables. Usually the problem isn’t your photos: it’s what happens between “that looks great” and an actual booking.',
    publishAt: '2026-12-21T11:51:00.000Z',
    updatedAt: '2026-12-21T11:54:00.000Z',
    body: `
<p><strong>Short answer:</strong> a restaurant Instagram with followers but no bookings is usually missing the step between interest and action. Make booking one tap from your profile, post practical information as well as pretty pictures, answer messages fast, and send people to a website where they can see the menu and book. Instagram creates the wish; something else has to take the booking.</p>

<h2>Why likes don’t become bookings</h2>
<ul>
<li><strong>Followers aren’t all guests.</strong> Many are other businesses, people far away, or people who followed once and forgot.</li>
<li><strong>The path is too long.</strong> Profile, link in bio, a homepage, a menu PDF, then a phone number. Every step loses people.</li>
<li><strong>Practical information is missing.</strong> Hours, prices, location and how to book are buried under beautiful photos.</li>
<li><strong>Messages go unanswered.</strong> A booking request in DMs answered the next day is a booking lost.</li>
</ul>

<h2>How to turn your restaurant Instagram into bookings</h2>
<h3>1. One tap to book from your profile</h3>
<p>Use your link in bio for your booking page, not your homepage. If your booking provider connects to Instagram, add a booking action button to your profile.</p>

<h3>2. Highlights that answer questions</h3>
<p>Create story highlights for Menu, Book, Find us and Hours. New visitors to your profile get answers without scrolling through months of posts.</p>

<h3>3. Post what makes people decide today</h3>
<p>Mix atmosphere with practical posts: tonight’s special, this week’s event, the new winter menu, a free table for Friday. In stories, add a link sticker to your booking page.</p>

<h3>4. Reply to messages fast</h3>
<p>Set up quick replies with your booking link and hours, and check messages at fixed times every day. Fast answers convert. Slow ones send people to the next place.</p>

<h3>5. Don’t make Instagram your only home</h3>
<p>Instagram is weak at what Google is strong at: being found by people searching for a place to eat nearby. Your website is what Google shows and links to, and it is the one place you fully control. See <a href="/blog/restaurant-website">what a restaurant website needs</a> and <a href="/blog/more-online-bookings-restaurant">how to get more online bookings</a>.</p>

<h2>A quick checklist</h2>
<ul>
<li>Link in bio goes straight to booking</li>
<li>Booking action button on the profile, if your provider supports it</li>
<li>Highlights for Menu, Book, Find us and Hours</li>
<li>Practical posts every week, with link stickers in stories</li>
<li>Messages answered within hours, with quick replies</li>
<li>A website that matches your Instagram and takes bookings</li>
</ul>
<p>Your Instagram already shows what your place feels like. A website that turns that feeling into bookings is the missing piece. Get a <a href="/demo">free demo within 24 hours</a>, built from your own Instagram, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'Why does my restaurant Instagram not bring bookings?', a: 'Usually because the path from post to booking is too long, practical information like hours and prices is hard to find, or messages aren’t answered quickly. Many followers are also not local guests.' },
      { q: 'What link should a restaurant put in its Instagram bio?', a: 'A direct link to your booking page, or a page with the menu and a booking button at the top. Avoid sending people to a homepage where they have to search.' },
      { q: 'Is Instagram enough without a website?', a: 'No. Instagram is good for atmosphere, but Google shows and links to websites when people search for places to eat, and a website is the one channel you fully control.' },
    ],
  },
  {
    ...base,
    id: 'seed-instagram-bookings-es',
    locale: 'es',
    slug: 'instagram-de-tu-restaurante-reservas',
    title: '¿El Instagram de tu restaurante tiene seguidores pero no reservas? Esto es lo que falta',
    metaTitle: 'Instagram de tu restaurante: seguidores pero no reservas',
    metaDescription: 'Por qué el Instagram de tu restaurante tiene “me gusta” pero no reservas, y cómo arreglarlo: enlace en la bio, botón de reservar, publicaciones útiles, una web.',
    focusKeyword: 'Instagram de tu restaurante',
    excerpt: 'Los “me gusta” alegran, pero no llenan mesas. Normalmente el problema no son tus fotos, sino lo que pasa entre “qué buena pinta” y una reserva de verdad.',
    publishAt: '2026-12-21T11:57:00.000Z',
    updatedAt: '2026-12-21T12:00:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> cuando el Instagram de tu restaurante tiene seguidores pero no reservas, suele faltar el paso entre el interés y la acción. Haz que reservar sea un toque desde tu perfil, publica información práctica además de fotos bonitas, contesta rápido los mensajes y lleva a la gente a una web donde vea la carta y reserve. Instagram crea las ganas; otra cosa tiene que recoger la reserva.</p>

<h2>Por qué los “me gusta” no se convierten en reservas</h2>
<ul>
<li><strong>No todos los seguidores son clientes.</strong> Muchos son otros negocios, gente que vive lejos o que te siguió una vez y se olvidó.</li>
<li><strong>El camino es demasiado largo.</strong> Perfil, enlace en la bio, una portada, una carta en PDF y luego un teléfono. Cada paso hace perder gente.</li>
<li><strong>Falta información práctica.</strong> Horario, precios, ubicación y cómo reservar quedan enterrados bajo fotos bonitas.</li>
<li><strong>Los mensajes no se contestan.</strong> Una petición de reserva por mensaje respondida al día siguiente es una reserva perdida.</li>
</ul>

<h2>Cómo convertir el Instagram de tu restaurante en reservas</h2>
<h3>1. Reservar con un toque desde tu perfil</h3>
<p>Usa el enlace de la bio para tu página de reservas, no para la portada. Si tu proveedor de reservas se conecta con Instagram, añade un botón de reservar al perfil.</p>

<h3>2. Destacadas que respondan dudas</h3>
<p>Crea historias destacadas de Carta, Reservar, Dónde estamos y Horario. Quien llega nuevo a tu perfil encuentra respuestas sin bajar por meses de publicaciones.</p>

<h3>3. Publica lo que hace decidir hoy</h3>
<p>Mezcla ambiente con publicaciones prácticas: la sugerencia de esta noche, el evento de esta semana, la nueva carta de invierno, una mesa libre para el viernes. En las historias, añade un sticker de enlace a tu página de reservas.</p>

<h3>4. Contesta rápido los mensajes</h3>
<p>Configura respuestas rápidas con tu enlace de reservas y tu horario, y revisa los mensajes a horas fijas cada día. Contestar rápido convierte. Contestar tarde manda a la gente al local de al lado.</p>

<h3>5. Que Instagram no sea tu única casa</h3>
<p>Instagram es flojo justo en lo que Google es fuerte: que te encuentre quien busca dónde comer cerca. Tu web es lo que Google muestra y enlaza, y es el único sitio que controlas del todo. Mira <a href="/es/blog/pagina-web-para-restaurante">qué necesita una página web para restaurante</a> y <a href="/es/blog/mas-reservas-online-restaurante">cómo conseguir más reservas online</a>.</p>

<h2>Lista rápida</h2>
<ul>
<li>El enlace de la bio lleva directo a reservar</li>
<li>Botón de reservar en el perfil, si tu proveedor lo permite</li>
<li>Destacadas de Carta, Reservar, Dónde estamos y Horario</li>
<li>Publicaciones prácticas cada semana, con stickers de enlace en historias</li>
<li>Mensajes contestados en pocas horas, con respuestas rápidas</li>
<li>Una web a juego con tu Instagram que recibe reservas</li>
</ul>
<p>Tu Instagram ya enseña cómo es tu local. Una web que convierta esas ganas en reservas es la pieza que falta. Pide una <a href="/es/demo">demo gratis en 24 horas</a>, hecha a partir de tu propio Instagram, y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Por qué el Instagram de mi restaurante no trae reservas?', a: 'Normalmente porque el camino de la publicación a la reserva es demasiado largo, la información práctica como horario y precios cuesta de encontrar, o los mensajes no se contestan rápido. Además, muchos seguidores no son clientes de la zona.' },
      { q: '¿Qué enlace debe poner un restaurante en la bio de Instagram?', a: 'Un enlace directo a tu página de reservas, o a una página con la carta y el botón de reservar arriba. Evita mandar a la gente a una portada donde tenga que buscar.' },
      { q: '¿Basta con Instagram sin tener web?', a: 'No. Instagram va bien para transmitir ambiente, pero cuando alguien busca dónde comer, Google muestra y enlaza webs, y la web es el único canal que controlas del todo.' },
    ],
  },
]
