import type { Article } from '../types'

const group = 'direct-bookings'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const directBookings: Article[] = [
  {
    ...base,
    id: 'seed-direct-bookings-en',
    locale: 'en',
    slug: 'restaurant-bookings-without-commission',
    title: 'Restaurant bookings without commission: how to get more direct reservations',
    metaTitle: 'Restaurant Bookings Without Commission: A Practical Guide',
    metaDescription: 'How restaurants in Spain can take more bookings without commission: what to keep on the platforms, what to change, and what to put on your website.',
    focusKeyword: 'bookings without commission',
    excerpt: 'Booking platforms are useful for being discovered, but paying for guests who already knew your name adds up. Here’s how to move regulars and returning guests to direct bookings, without losing the new ones.',
    publishAt: '2026-12-21T09:30:00.000Z',
    updatedAt: '2026-12-21T09:30:00.000Z',
    body: `
<p><strong>Short answer:</strong> the way to more bookings without commission is to keep the booking platforms for discovery, but make booking directly the easiest option for anyone who already knows you. That means a booking button on your website and Google listing that goes to your own system, not to a marketplace, and a reason for regulars to use it.</p>

<h2>Why bookings without commission matter</h2>
<p>Most booking platforms charge in one of these ways: a monthly subscription, a fee per seated guest booked through their marketplace, or both. The details depend on your contract, so check yours. The point is simple: a fee per guest makes sense when the platform found you that guest. It makes much less sense when the guest searched for your name, found the platform first, and booked there out of habit.</p>
<p>A quick example with made-up numbers: if you pay 2 € per guest and 300 guests a month book through the marketplace, that’s 600 € a month. If half of them already knew you, around 300 € of that pays for guests you would have had anyway.</p>

<h2>Step 1: make your own booking button the default</h2>
<ul>
<li><strong>Your website.</strong> A “Book a table” button at the top of every page, opening your booking widget or form directly.</li>
<li><strong>Google Business Profile.</strong> Set the booking or website link to your own page. Many guests book straight from the map.</li>
<li><strong>Instagram.</strong> Link to your booking page, not to a marketplace listing.</li>
<li><strong>WhatsApp.</strong> For small places, a WhatsApp button is often the booking system guests prefer. Just make sure someone answers.</li>
</ul>

<h2>Step 2: separate the widget from the marketplace</h2>
<p>Many booking systems offer two things: a marketplace where new guests find you, and a widget for your own website. Bookings made through your own widget are often treated differently from marketplace bookings. Ask your provider exactly how each is charged, and make sure your website uses the right one.</p>

<h2>Step 3: give guests a reason to book direct</h2>
<ul>
<li>The best tables or terrace seats reserved for direct bookings</li>
<li>Group and private dining enquiries handled only through your website</li>
<li>A note in the confirmation email: “Next time, book directly with us”</li>
<li>No discounts needed: convenience and a personal touch usually win</li>
</ul>

<h2>Step 4: make the website worth landing on</h2>
<p>Guests only book direct if your site is easier than the alternative. That means it loads quickly on a phone, shows the menu as a real page, and puts the booking button within reach of a thumb. If your site is slow or out of date, guests go back to the platform they trust. We cover the essentials in our guide to <a href="/blog/restaurant-website">what a restaurant website needs</a>.</p>

<h2>Don’t quit the platforms overnight</h2>
<p>For many restaurants, especially in tourist areas, marketplaces bring real new guests. The goal is not to leave them. It is to stop paying for the guests you already won. Track for a month or two how many bookings come through each channel, then decide.</p>
<p>Want to see what a website built around direct bookings looks like for your place? Get a <a href="/demo">free demo within 24 hours</a>, or <a href="/restaurants">see what we build for restaurants</a>.</p>
`,
    faqs: [
      { q: 'How can a restaurant take bookings without paying commission?', a: 'Use your own booking widget, form or WhatsApp on your website, Google listing and Instagram, and make it the easiest way to book for anyone who already knows you. Keep marketplaces for discovering new guests.' },
      { q: 'Do I have to leave booking platforms to save money?', a: 'No. Platforms can bring new guests. The saving comes from moving regulars and people who search for your name to direct bookings.' },
      { q: 'Are bookings through my own website widget charged the same?', a: 'It depends on the provider and your contract. Many treat bookings from your own widget differently from marketplace bookings, so ask your provider how each is charged.' },
      { q: 'Is WhatsApp good enough for restaurant bookings?', a: 'For small places, yes, as long as someone replies quickly. For larger restaurants, a booking system that confirms automatically saves a lot of time.' },
    ],
  },
  {
    ...base,
    id: 'seed-direct-bookings-es',
    locale: 'es',
    slug: 'reservas-sin-comision-restaurante',
    title: 'Reservas sin comisión: cómo conseguir más reservas directas en tu restaurante',
    metaTitle: 'Reservas sin comisión para tu restaurante: guía práctica',
    metaDescription: 'Cómo puede un restaurante recibir más reservas sin comisión: qué mantener en las plataformas, qué cambiar y qué poner en tu web.',
    focusKeyword: 'reservas sin comisión',
    excerpt: 'Las plataformas de reservas sirven para que te descubran, pero pagar por clientes que ya te conocían sale caro. Así puedes pasar a los habituales a reserva directa sin perder a los nuevos.',
    publishAt: '2026-12-21T09:35:00.000Z',
    updatedAt: '2026-12-21T09:35:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> la clave de las reservas sin comisión es mantener las plataformas de reservas para que te descubran, pero hacer que reservar directamente sea lo más fácil para quien ya te conoce. Eso significa un botón de reservar en tu web y en tu ficha de Google que lleve a tu propio sistema, no a un marketplace, y un motivo para que los habituales lo usen.</p>

<h2>Por qué importan las reservas sin comisión</h2>
<p>La mayoría de plataformas de reservas cobran de una de estas formas: una cuota mensual, una comisión por cliente sentado que reserva desde su marketplace, o ambas. Los detalles dependen de tu contrato, así que revisa el tuyo. La idea es sencilla: pagar por cliente tiene sentido cuando la plataforma te ha traído ese cliente. Tiene mucho menos sentido cuando el cliente buscó tu nombre, encontró primero la plataforma y reservó ahí por costumbre.</p>
<p>Un ejemplo con números inventados: si pagas 2 € por cliente y 300 clientes al mes reservan desde el marketplace, son 600 € al mes. Si la mitad ya te conocía, unos 300 € pagan clientes que habrías tenido igualmente.</p>

<h2>Paso 1: que tu botón de reservar sea el principal</h2>
<ul>
<li><strong>Tu web.</strong> Un botón “Reservar mesa” arriba en todas las páginas, que abra directamente tu sistema o formulario.</li>
<li><strong>Ficha de Google Business.</strong> Pon como enlace de reservas o web tu propia página. Mucha gente reserva directamente desde el mapa.</li>
<li><strong>Instagram.</strong> Enlaza a tu página de reservas, no a tu ficha en un marketplace.</li>
<li><strong>WhatsApp.</strong> En locales pequeños, un botón de WhatsApp suele ser el sistema de reservas que prefiere el cliente. Eso sí, que alguien conteste.</li>
</ul>

<h2>Paso 2: separa el widget del marketplace</h2>
<p>Muchos sistemas de reservas ofrecen dos cosas: un marketplace donde te descubren clientes nuevos y un widget para tu propia web. Las reservas hechas desde tu widget suelen tratarse distinto de las del marketplace. Pregunta a tu proveedor cómo se cobra cada una y asegúrate de que tu web usa la correcta.</p>

<h2>Paso 3: dale al cliente un motivo para reservar directo</h2>
<ul>
<li>Las mejores mesas o la terraza reservadas para reservas directas</li>
<li>Grupos y eventos privados gestionados solo desde tu web</li>
<li>Una nota en el email de confirmación: “La próxima vez, reserva directamente con nosotros”</li>
<li>No hace falta descuento: la comodidad y el trato cercano suelen bastar</li>
</ul>

<h2>Paso 4: que tu web merezca la visita</h2>
<p>El cliente solo reserva directo si tu web es más fácil que la alternativa. Es decir, que cargue rápido en el móvil, que la carta sea una página de verdad y que el botón de reservar esté a mano. Si tu web es lenta o está desactualizada, el cliente vuelve a la plataforma en la que confía. Lo esencial está en nuestra guía sobre <a href="/es/blog/pagina-web-para-restaurante">qué necesita una página web para restaurante</a>.</p>

<h2>No dejes las plataformas de golpe</h2>
<p>Para muchos restaurantes, sobre todo en zonas turísticas, los marketplaces traen clientes nuevos de verdad. El objetivo no es abandonarlos, sino dejar de pagar por los clientes que ya habías ganado. Mide durante uno o dos meses cuántas reservas llegan por cada canal y después decide.</p>
<p>¿Quieres ver cómo sería para tu local una web pensada para las reservas directas? Pide una <a href="/es/demo">demo gratis en 24 horas</a> o <a href="/es/restaurantes">mira lo que hacemos para restaurantes</a>.</p>
`,
    faqs: [
      { q: '¿Cómo puede un restaurante recibir reservas sin pagar comisión?', a: 'Usando su propio widget, formulario o WhatsApp en la web, la ficha de Google e Instagram, y haciendo que sea la forma más fácil de reservar para quien ya le conoce. Las plataformas se pueden mantener para captar clientes nuevos.' },
      { q: '¿Tengo que dejar las plataformas de reservas para ahorrar?', a: 'No. Las plataformas pueden traerte clientes nuevos. El ahorro viene de pasar a reserva directa a los habituales y a quien busca tu nombre.' },
      { q: '¿Las reservas desde el widget de mi web se cobran igual?', a: 'Depende del proveedor y de tu contrato. Muchos tratan distinto las reservas desde tu propio widget y las del marketplace, así que pregunta cómo se cobra cada una.' },
      { q: '¿Sirve WhatsApp para las reservas de un restaurante?', a: 'En locales pequeños sí, siempre que alguien conteste rápido. En restaurantes más grandes, un sistema que confirma solo ahorra mucho tiempo.' },
    ],
  },
]
