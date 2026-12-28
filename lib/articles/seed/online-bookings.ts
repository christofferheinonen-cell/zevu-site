import type { Article } from '../types'

const group = 'online-bookings'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const onlineBookings: Article[] = [
  {
    ...base,
    id: 'seed-online-bookings-en',
    locale: 'en',
    slug: 'more-online-bookings-restaurant',
    title: 'How to get more online bookings for your restaurant',
    metaTitle: 'How to Get More Online Bookings for Your Restaurant',
    metaDescription: 'How to get more online bookings for your restaurant: put the button everywhere guests look, cut the steps, confirm instantly and handle groups properly.',
    focusKeyword: 'more online bookings',
    excerpt: 'Many guests who want to book give up halfway: the button is hidden, the form is long, or nobody answers. Here’s how to remove the friction and turn interest into reservations.',
    publishAt: '2026-12-21T12:51:00.000Z',
    updatedAt: '2026-12-28T12:24:00.000Z',
    body: `
<p><strong>Short answer:</strong> to get more online bookings, put a booking button everywhere guests look for you, make booking take under a minute on a phone, confirm instantly, and give groups their own simple enquiry route. Most restaurants don’t lack interest. They lose guests to friction.</p>

<h2>Where online bookings get lost</h2>
<ul>
<li>The booking button is hidden in a menu, or missing from Google and Instagram.</li>
<li>The form asks for too much, or doesn’t work well on a phone.</li>
<li>Guests can’t see availability, so they phone, nobody picks up, and they book elsewhere.</li>
<li>No confirmation arrives, so the guest isn’t sure it worked.</li>
<li>The page is only in Spanish, and visitors give up.</li>
</ul>

<h2>How to get more online bookings</h2>
<h3>1. A booking button everywhere</h3>
<p>At the top of every page on your website, as the main action on your Google listing, in your Instagram profile, and in your WhatsApp business profile. If your booking provider supports booking directly from Google, switch it on. If your <a href="/blog/restaurant-instagram-bookings">restaurant Instagram</a> gets likes but no tables, a missing booking link is often part of the reason.</p>

<h3>2. Under a minute on a phone</h3>
<p>Date, time, number of guests, name and phone. That is all you need for most tables. Every extra field loses some people. Test it yourself on mobile data, with one hand.</p>

<h3>3. Show availability</h3>
<p>Let guests see free times instead of sending a request and waiting. If a slot is full, offer the nearest alternatives or a waiting list rather than a dead end.</p>

<h3>4. Confirm instantly, remind later</h3>
<p>An immediate confirmation by WhatsApp, SMS or email, then a reminder the day before with a one-tap cancel link. It builds trust and protects you from empty tables, as we explain in <a href="/blog/reduce-restaurant-no-shows">how to reduce restaurant no-shows</a>.</p>

<h3>5. A separate route for groups</h3>
<p>Birthdays, company dinners and large tables are worth the most but rarely fit a standard widget. A short enquiry form for groups, answered the same day, wins bookings that would otherwise go to whoever replies first.</p>

<h3>6. Prefer your own channel</h3>
<p>Platforms help new guests find you, but bookings on your own website are cheaper and give you the guest’s details. See <a href="/blog/restaurant-bookings-without-commission">restaurant bookings without commission</a>.</p>

<h2>A quick checklist</h2>
<ul>
<li>Booking button on every page, Google, Instagram and WhatsApp</li>
<li>Booking takes under a minute on a phone</li>
<li>Availability visible, with alternatives when full</li>
<li>Instant confirmation and a reminder the day before</li>
<li>A simple group enquiry form, answered the same day</li>
<li>Booking page in Spanish and English</li>
</ul>
<p>Want to see a website built around one-tap booking for your place? Get a <a href="/demo">free demo within 24 hours</a>: if you don’t like it, you don’t pay.</p>
`,
    faqs: [
      { q: 'How can my restaurant get more online bookings?', a: 'Put a booking button on your website, Google listing, Instagram and WhatsApp, make booking take under a minute on a phone, show availability, confirm instantly and offer a separate enquiry form for groups.' },
      { q: 'What information should a restaurant booking form ask for?', a: 'For most tables: date, time, number of guests, name and phone number. Ask for more only for groups or special events.' },
      { q: 'Can guests book my restaurant directly from Google?', a: 'Often, yes, if your booking provider supports it. Check with your provider and enable it, since many guests decide from your Google listing.' },
    ],
  },
  {
    ...base,
    id: 'seed-online-bookings-es',
    locale: 'es',
    slug: 'mas-reservas-online-restaurante',
    title: 'Cómo conseguir más reservas online para tu restaurante',
    metaTitle: 'Cómo conseguir más reservas online para tu restaurante',
    metaDescription: 'Cómo conseguir más reservas online en tu restaurante: el botón donde el cliente mira, menos pasos, confirmación al momento y una vía propia para grupos.',
    focusKeyword: 'más reservas online',
    excerpt: 'Muchos clientes que quieren reservar se rinden a medias: el botón está escondido, el formulario es largo o nadie contesta. Así quitas esa fricción y conviertes el interés en reservas.',
    publishAt: '2026-12-21T12:57:00.000Z',
    updatedAt: '2026-12-28T12:24:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para conseguir más reservas online, pon un botón de reservar en todos los sitios donde te buscan, que reservar lleve menos de un minuto en el móvil, confirma al momento y dale a los grupos una vía de consulta sencilla. A la mayoría de restaurantes no les falta interés. Pierden clientes por la fricción.</p>

<h2>Dónde se pierden las reservas online</h2>
<ul>
<li>El botón de reservar está escondido en un menú, o no está en Google ni en Instagram.</li>
<li>El formulario pide demasiado, o no funciona bien en el móvil.</li>
<li>No se ve la disponibilidad, así que el cliente llama, nadie coge y reserva en otro sitio.</li>
<li>No llega confirmación y el cliente no sabe si ha funcionado.</li>
<li>La página solo está en español y el visitante se rinde.</li>
</ul>

<h2>Cómo conseguir más reservas online</h2>
<h3>1. Un botón de reservar en todas partes</h3>
<p>Arriba en todas las páginas de tu web, como acción principal en tu ficha de Google, en tu perfil de Instagram y en tu perfil de WhatsApp Business. Si tu proveedor de reservas permite reservar directamente desde Google, actívalo. Si <a href="/es/blog/instagram-de-tu-restaurante-reservas">el Instagram de tu restaurante</a> tiene seguidores pero no trae reservas, muchas veces falta justo ese enlace.</p>

<h3>2. Menos de un minuto en el móvil</h3>
<p>Fecha, hora, número de personas, nombre y teléfono. Es todo lo que necesitas para la mayoría de mesas. Cada campo de más hace perder a alguien. Pruébalo tú con datos móviles y con una sola mano.</p>

<h3>3. Enseña la disponibilidad</h3>
<p>Deja que el cliente vea las horas libres en vez de mandar una solicitud y esperar. Si una hora está completa, ofrece las más cercanas o una lista de espera, no un callejón sin salida.</p>

<h3>4. Confirma al momento y recuerda después</h3>
<p>Una confirmación inmediata por WhatsApp, SMS o email, y un recordatorio el día antes con un enlace para cancelar. Da confianza y te protege de las mesas vacías, como explicamos en <a href="/es/blog/reducir-los-no-shows-restaurante">cómo reducir los no-shows</a>.</p>

<h3>5. Una vía aparte para grupos</h3>
<p>Cumpleaños, cenas de empresa y mesas grandes son lo que más vale, pero rara vez encajan en un widget estándar. Un formulario corto para grupos, respondido el mismo día, gana reservas que si no se lleva quien conteste primero.</p>

<h3>6. Prioriza tu propio canal</h3>
<p>Las plataformas ayudan a que te descubran, pero las reservas en tu propia web salen más baratas y te dan los datos del cliente. Mira <a href="/es/blog/reservas-sin-comision-restaurante">reservas sin comisión</a>.</p>

<h2>Lista para conseguir más reservas online</h2>
<ul>
<li>Botón de reservar en cada página, en Google, Instagram y WhatsApp</li>
<li>Reservar lleva menos de un minuto en el móvil</li>
<li>Disponibilidad visible, con alternativas si está completo</li>
<li>Confirmación inmediata y recordatorio el día antes</li>
<li>Un formulario sencillo para grupos, respondido el mismo día</li>
<li>Página de reservas en español e inglés</li>
</ul>
<p>¿Quieres ver una web pensada para reservar con un toque en tu local? Pide una <a href="/es/demo">demo gratis en 24 horas</a>: si no te gusta, no pagas.</p>
`,
    faqs: [
      { q: '¿Cómo puede mi restaurante conseguir más reservas online?', a: 'Poniendo un botón de reservar en la web, la ficha de Google, Instagram y WhatsApp, haciendo que reservar lleve menos de un minuto en el móvil, mostrando la disponibilidad, confirmando al momento y ofreciendo un formulario aparte para grupos.' },
      { q: '¿Qué datos debe pedir el formulario de reservas de un restaurante?', a: 'Para la mayoría de mesas: fecha, hora, número de personas, nombre y teléfono. Pide más solo para grupos o eventos especiales.' },
      { q: '¿Se puede reservar en mi restaurante directamente desde Google?', a: 'A menudo sí, si tu proveedor de reservas lo permite. Consúltalo y actívalo, porque mucha gente decide desde tu ficha de Google.' },
    ],
  },
]
