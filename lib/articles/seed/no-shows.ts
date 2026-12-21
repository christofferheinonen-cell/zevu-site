import type { Article } from '../types'

const group = 'no-shows'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const noShows: Article[] = [
  {
    ...base,
    id: 'seed-no-shows-en',
    locale: 'en',
    slug: 'reduce-restaurant-no-shows',
    title: 'How to reduce restaurant no-shows without scaring guests away',
    metaTitle: 'How to Reduce Restaurant No-Shows Without Losing Guests',
    metaDescription: 'How to reduce restaurant no-shows: reminders, easy cancellation, deposits for groups and peak nights, and a waiting list, without making booking harder.',
    focusKeyword: 'restaurant no-shows',
    excerpt: 'An empty table on a full Saturday hurts twice: you lose the guest who didn’t come and the one you turned away. Here’s how to cut restaurant no-shows without punishing everyone else.',
    publishAt: '2026-12-21T12:27:00.000Z',
    updatedAt: '2026-12-21T12:30:00.000Z',
    body: `
<p><strong>Short answer:</strong> most restaurant no-shows are people who forgot or found it awkward to cancel, not people who don’t care. Send a reminder the day before, make cancelling one tap, and save deposits or card guarantees for groups and your busiest nights. Keep a waiting list so a cancelled table gets filled.</p>

<h2>Why restaurant no-shows happen</h2>
<ul>
<li>The guest forgot, especially if they booked days or weeks ahead.</li>
<li>Plans changed, and cancelling meant a phone call they didn’t feel like making.</li>
<li>They booked at several places to decide later.</li>
<li>The booking had no name, no confirmation and no sense of commitment.</li>
</ul>
<p>Each cause has a different fix, and only the last one calls for anything strict.</p>

<h2>1. Confirm and remind</h2>
<p>A confirmation straight after booking and a reminder the day before, by WhatsApp, SMS or email, is the most effective single step. Ask guests to reply or tap to confirm. Most booking systems can automate this.</p>

<h2>2. Make cancelling easier than not showing up</h2>
<p>It sounds backwards, but a one-tap cancel link reduces empty tables. A guest who would never phone to cancel will happily tap a link, and you get the table back in time to offer it to someone else.</p>

<h2>3. Ask for a guarantee only where it matters</h2>
<p>Deposits or card guarantees put some guests off, so don’t apply them to every table. Use them for:</p>
<ul>
<li>Large groups</li>
<li>Your busiest nights and holidays like New Year’s Eve or Valentine’s Day</li>
<li>Tasting menus and special events</li>
</ul>
<p>State the policy clearly before the guest books, on your website and in the booking form, so it never feels like a surprise.</p>

<h2>4. Keep a waiting list</h2>
<p>When a table frees up, a waiting list turns a loss into a booking. Even a simple list of WhatsApp numbers for walk-ins and people you couldn’t seat works.</p>

<h2>5. Take the booking on your own channel</h2>
<p>Guests who book directly with you, with their name, phone number and a personal confirmation, tend to feel more committed than those who book anonymously through a large platform. It also means you hold the contact details to remind them. Our guide to <a href="/blog/restaurant-bookings-without-commission">bookings without commission</a> explains how to move more guests to direct booking.</p>

<h2>A quick checklist</h2>
<ul>
<li>Instant confirmation after every booking</li>
<li>Reminder the day before, with a confirm button</li>
<li>One-tap cancellation link</li>
<li>Deposits or card guarantees only for groups and peak nights</li>
<li>Cancellation policy visible before booking</li>
<li>A waiting list for busy nights</li>
</ul>
<p>Your website is where the booking policy lives and where direct bookings start. If yours doesn’t make that easy, get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'How can a restaurant reduce no-shows?', a: 'Send a confirmation and a reminder the day before, make cancelling a one-tap link, use deposits or card guarantees only for groups and peak nights, and keep a waiting list.' },
      { q: 'Should restaurants charge for no-shows?', a: 'For groups, special events and the busiest nights, a deposit or card guarantee is common and reasonable. For everyday tables, reminders and easy cancellation usually work better and don’t put guests off.' },
      { q: 'Do booking reminders really reduce no-shows?', a: 'Yes. Many no-shows are guests who simply forgot, and a reminder with a confirm or cancel button addresses that directly.' },
    ],
  },
  {
    ...base,
    id: 'seed-no-shows-es',
    locale: 'es',
    slug: 'reducir-los-no-shows-restaurante',
    title: 'Cómo reducir los no-shows en tu restaurante sin espantar clientes',
    metaTitle: 'Cómo reducir los no-shows en tu restaurante',
    metaDescription: 'Cómo reducir los no-shows en tu restaurante: recordatorios, cancelación fácil, señal para grupos y noches fuertes y lista de espera, sin complicar las reservas.',
    focusKeyword: 'reducir los no-shows',
    excerpt: 'Una mesa vacía en un sábado lleno duele dos veces: pierdes al cliente que no vino y al que rechazaste. Así puedes reducir los no-shows sin castigar a todos los demás.',
    publishAt: '2026-12-21T12:33:00.000Z',
    updatedAt: '2026-12-21T12:36:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para reducir los no-shows, piensa que la mayoría son personas que se olvidaron o a las que les dio pereza cancelar, no gente a la que le da igual. Manda un recordatorio el día antes, haz que cancelar sea un solo toque y deja la señal o la garantía con tarjeta para grupos y noches fuertes. Ten una lista de espera para volver a llenar la mesa.</p>

<h2>Por qué hay no-shows</h2>
<ul>
<li>El cliente se olvidó, sobre todo si reservó con días o semanas de antelación.</li>
<li>Cambiaron los planes y cancelar suponía una llamada que no le apetecía hacer.</li>
<li>Reservó en varios sitios para decidir después.</li>
<li>La reserva no tenía nombre, ni confirmación, ni sensación de compromiso.</li>
</ul>
<p>Cada causa tiene una solución distinta, y solo la última pide algo estricto.</p>

<h2>1. Confirma y recuerda</h2>
<p>Una confirmación justo después de reservar y un recordatorio el día antes, por WhatsApp, SMS o email, es el paso más eficaz. Pide al cliente que responda o toque para confirmar. La mayoría de sistemas de reservas lo hacen solos.</p>

<h2>2. Que cancelar sea más fácil que no venir</h2>
<p>Parece al revés, pero un enlace para cancelar con un toque reduce las mesas vacías. Quien nunca llamaría para cancelar sí toca un enlace, y tú recuperas la mesa a tiempo para dársela a otro.</p>

<h2>3. Pide garantía solo donde importa</h2>
<p>La señal o la garantía con tarjeta echan para atrás a algunos clientes, así que no la apliques a todas las mesas. Úsala para:</p>
<ul>
<li>Grupos grandes</li>
<li>Tus noches más fuertes y fechas como Nochevieja o San Valentín</li>
<li>Menús degustación y eventos especiales</li>
</ul>
<p>Explica la política con claridad antes de reservar, en tu web y en el formulario, para que nunca sea una sorpresa.</p>

<h2>4. Ten una lista de espera</h2>
<p>Cuando se libera una mesa, la lista de espera convierte una pérdida en una reserva. Basta con una lista de números de WhatsApp de quien no pudiste sentar.</p>

<h2>5. Recibe la reserva por tu propio canal</h2>
<p>Quien reserva directamente contigo, con su nombre, su teléfono y una confirmación personal, suele sentirse más comprometido que quien reserva de forma anónima en una gran plataforma. Además, tienes sus datos para recordárselo. Nuestra guía de <a href="/es/blog/reservas-sin-comision-restaurante">reservas sin comisión</a> explica cómo pasar más clientes a la reserva directa.</p>

<h2>Lista para reducir los no-shows</h2>
<ul>
<li>Confirmación inmediata tras cada reserva</li>
<li>Recordatorio el día antes, con botón para confirmar</li>
<li>Enlace para cancelar con un toque</li>
<li>Señal o garantía con tarjeta solo para grupos y noches fuertes</li>
<li>Política de cancelación visible antes de reservar</li>
<li>Lista de espera para las noches con más demanda</li>
</ul>
<p>Tu web es donde vive la política de reservas y donde empiezan las reservas directas. Si la tuya no lo pone fácil, pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Cómo puede un restaurante reducir los no-shows?', a: 'Enviando confirmación y un recordatorio el día antes, haciendo que cancelar sea un enlace de un toque, pidiendo señal o garantía con tarjeta solo para grupos y noches fuertes, y teniendo una lista de espera.' },
      { q: '¿Deben los restaurantes cobrar por los no-shows?', a: 'Para grupos, eventos especiales y las noches más fuertes, una señal o garantía con tarjeta es habitual y razonable. Para las mesas del día a día, los recordatorios y la cancelación fácil suelen funcionar mejor y no espantan al cliente.' },
      { q: '¿Los recordatorios de reserva reducen de verdad los no-shows?', a: 'Sí. Muchos no-shows son clientes que simplemente se olvidaron, y un recordatorio con botón para confirmar o cancelar resuelve eso directamente.' },
    ],
  },
]
