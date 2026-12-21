import type { Article } from '../types'

const group = 'gift-cards'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const giftCards: Article[] = [
  {
    ...base,
    id: 'seed-gift-cards-en',
    locale: 'en',
    slug: 'restaurant-gift-cards',
    title: 'Restaurant gift cards: how to sell more of them online',
    metaTitle: 'Restaurant Gift Cards: How to Sell More Online',
    metaDescription: 'How to sell restaurant gift cards online: experiences rather than amounts, the dates that sell, clear terms, and how to make buying one take under a minute.',
    focusKeyword: 'restaurant gift cards',
    excerpt: 'Gift cards bring money in before the guest arrives, and often bring new guests too. Here’s how to sell more of them, starting with Valentine’s Day, Father’s Day and Mother’s Day.',
    publishAt: '2027-01-11T09:10:00.000Z',
    updatedAt: '2027-01-11T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> to sell more restaurant gift cards, sell experiences rather than amounts, make them buyable online in under a minute with instant delivery by email, promote them before the dates people buy gifts, and state the terms clearly. A gift card is often a new guest brought to you by an existing one.</p>

<h2>Sell experiences, not amounts</h2>
<p>“Dinner for two with a bottle of wine” sells better than “50 € voucher”. It is easier to give, it feels more personal, and it tells the recipient exactly what to expect. Offer two or three experiences, and an open amount for people who prefer it.</p>

<h2>The dates that sell</h2>
<ul>
<li><strong>Valentine’s Day</strong> (14 February)</li>
<li><strong>Father’s Day</strong> in Spain (19 March)</li>
<li><strong>Mother’s Day</strong> in Spain (first Sunday in May)</li>
<li><strong>Christmas and Reyes</strong>, the biggest season of all</li>
<li><strong>Company gifts</strong> for clients and staff, usually ordered in November</li>
</ul>
<p>Start promoting two to three weeks before each date, and remind people again a few days before, when last-minute buyers are looking.</p>

<h2>Make buying effortless</h2>
<ul>
<li>A gift card page on your website, linked from the homepage and your Instagram bio</li>
<li>Payment online, with the card sent instantly by email, ready to print or forward</li>
<li>A personal message field</li>
<li>Available in Spanish and English, since many buyers live abroad and gift to family here</li>
</ul>

<h2>Clear terms avoid problems</h2>
<p>State clearly how long the card is valid, whether it can be split over several visits, whether it can be used on special dates, and how to book. Check the consumer rules that apply in your region before setting an expiry date.</p>

<h2>Turn recipients into regulars</h2>
<p>A gift card guest is often someone who has never been to your restaurant. Treat them like a regular on their first visit, and ask them for a review. See <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a>. To make booking easy when they redeem the card, see <a href="/blog/more-online-bookings-restaurant">how to get more online bookings</a>.</p>
<h2>Restaurant gift cards checklist</h2>
<ul>
<li>Two or three experiences, plus an open amount</li>
<li>Online purchase with instant email delivery</li>
<li>A personal message field</li>
<li>A gift card page linked from your homepage and Instagram bio</li>
<li>Promotion two to three weeks before each gift date</li>
<li>Clear terms on validity, use and booking</li>
<li>A warm welcome and a review request when the card is used</li>
</ul>
<p>Online gift cards are included in our Degustación package. Want to see how a gift card page could look on your website? Get a <a href="/demo">free demo within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'How can a restaurant sell more gift cards?', a: 'Sell experiences rather than amounts, make them buyable online with instant email delivery, promote them before gift dates like Valentine’s Day and Christmas, and state the terms clearly.' },
      { q: 'When do restaurant gift cards sell most?', a: 'Around Christmas and Reyes, Valentine’s Day, Father’s Day on 19 March, Mother’s Day in May, and for company gifts in November.' },
      { q: 'Should restaurant gift cards expire?', a: 'Many restaurants set a validity period. State it clearly at purchase, and check the consumer rules in your region before deciding.' },
    ],
  },
  {
    ...base,
    id: 'seed-gift-cards-es',
    locale: 'es',
    slug: 'tarjetas-regalo-restaurante',
    title: 'Tarjetas regalo para tu restaurante: cómo vender más online',
    metaTitle: 'Tarjetas regalo para restaurantes: cómo vender más online',
    metaDescription: 'Cómo vender tarjetas regalo de tu restaurante online: experiencias en vez de importes, las fechas que venden, condiciones claras y compra en menos de un minuto.',
    focusKeyword: 'tarjetas regalo',
    excerpt: 'Las tarjetas regalo traen dinero antes de que llegue el cliente, y a menudo clientes nuevos. Así puedes vender más, empezando por San Valentín, el Día del Padre y el Día de la Madre.',
    publishAt: '2027-01-11T09:15:00.000Z',
    updatedAt: '2027-01-11T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para vender más tarjetas regalo, vende experiencias en vez de importes, que se puedan comprar online en menos de un minuto y lleguen al momento por email, promociónalas antes de las fechas en que la gente regala y explica las condiciones con claridad. Una tarjeta regalo suele ser un cliente nuevo que te trae uno que ya tienes.</p>

<h2>Vende experiencias, no importes</h2>
<p>“Cena para dos con una botella de vino” se vende mejor que “vale de 50 €”. Es más fácil de regalar, parece más personal y le dice a quien la recibe exactamente qué esperar. Ofrece dos o tres experiencias y un importe libre para quien lo prefiera.</p>

<h2>Las fechas que venden</h2>
<ul>
<li><strong>San Valentín</strong> (14 de febrero)</li>
<li><strong>Día del Padre</strong> (19 de marzo)</li>
<li><strong>Día de la Madre</strong> (primer domingo de mayo)</li>
<li><strong>Navidad y Reyes</strong>, la temporada más fuerte</li>
<li><strong>Regalos de empresa</strong> para clientes y equipo, normalmente encargados en noviembre</li>
</ul>
<p>Empieza a promocionarlas dos o tres semanas antes de cada fecha y recuérdalo unos días antes, cuando buscan los de última hora.</p>

<h2>Que comprarla no cueste nada</h2>
<ul>
<li>Una página de tarjetas regalo en tu web, enlazada desde la portada y la bio de Instagram</li>
<li>Pago online y envío inmediato por email, lista para imprimir o reenviar</li>
<li>Un campo para un mensaje personal</li>
<li>En español y en inglés, porque muchos compradores viven fuera y regalan a familia de aquí</li>
</ul>

<h2>Condiciones claras, sin problemas</h2>
<p>Indica con claridad cuánto tiempo es válida, si se puede usar en varias visitas, si vale en fechas especiales y cómo se reserva. Consulta la normativa de consumo que aplica en tu comunidad antes de fijar una caducidad.</p>

<h2>Convierte a quien la recibe en habitual</h2>
<p>Quien llega con una tarjeta regalo a menudo nunca ha estado en tu restaurante. Trátalo como a un habitual en su primera visita y pídele una reseña. Mira <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a>. Para que reservar sea fácil cuando la use, mira <a href="/es/blog/mas-reservas-online-restaurante">cómo conseguir más reservas online</a>.</p>
<h2>Lista para vender tarjetas regalo</h2>
<ul>
<li>Dos o tres experiencias, más un importe libre</li>
<li>Compra online con envío inmediato por email</li>
<li>Un campo para mensaje personal</li>
<li>Una página de tarjetas regalo enlazada desde la portada y la bio de Instagram</li>
<li>Promoción dos o tres semanas antes de cada fecha</li>
<li>Condiciones claras de validez, uso y reserva</li>
<li>Buena acogida y petición de reseña cuando se usa la tarjeta</li>
</ul>
<p>Las tarjetas regalo online están incluidas en nuestro paquete Degustación. ¿Quieres ver cómo quedaría una página de tarjetas regalo en tu web? Pide una <a href="/es/demo">demo gratis en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo puede un restaurante vender más tarjetas regalo?', a: 'Vendiendo experiencias en vez de importes, permitiendo comprarlas online con envío inmediato por email, promocionándolas antes de fechas como San Valentín y Navidad y explicando las condiciones con claridad.' },
      { q: '¿Cuándo se venden más tarjetas regalo de restaurante?', a: 'En Navidad y Reyes, San Valentín, el Día del Padre (19 de marzo), el Día de la Madre en mayo y como regalo de empresa en noviembre.' },
      { q: '¿Deben caducar las tarjetas regalo de un restaurante?', a: 'Muchos restaurantes fijan un plazo de validez. Indícalo con claridad al comprar y consulta la normativa de consumo de tu comunidad antes de decidir.' },
    ],
  },
]
