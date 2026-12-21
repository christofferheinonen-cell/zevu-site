import type { Article } from '../types'

const group = 'delivery-commissions'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const deliveryCommissions: Article[] = [
  {
    ...base,
    id: 'seed-delivery-commissions-en',
    locale: 'en',
    slug: 'delivery-app-commissions',
    title: 'Delivery app commissions eating your margin? How to take back your orders',
    metaTitle: 'Delivery App Commissions: How Restaurants Take Back Orders',
    metaDescription: 'How restaurants in Spain can reduce delivery app commissions from Glovo, Just Eat and Uber Eats: direct ordering, takeaway, pricing and when to keep the apps.',
    focusKeyword: 'delivery app commissions',
    excerpt: 'Delivery apps bring orders, but the commission on each one can wipe out most of the profit. Here’s how to move repeat customers to direct ordering without losing the reach.',
    publishAt: '2027-01-15T09:10:00.000Z',
    updatedAt: '2027-01-15T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> you don’t have to leave Glovo, Just Eat or Uber Eats to cut delivery app commissions. Keep them for new customers, and move repeat customers to ordering directly from you: a simple order page or takeaway by phone or WhatsApp. Price app orders to cover the commission, and make the direct route the easiest one.</p>

<h2>Why delivery app commissions hurt so much</h2>
<p>Apps usually charge a percentage of every order, and depending on your contract and whether they handle delivery, it can be a large share of the order. On a dish with a normal restaurant margin, that can leave you with little or nothing. Check your contract for the exact rate, then do the sum on your three best-selling dishes. The result often explains why delivery feels busy but not profitable.</p>
<p>The painful part is paying it on customers who already know you and order every week.</p>

<h2>How to reduce delivery app commissions</h2>
<h3>1. Offer direct ordering</h3>
<p>An order page on your own website, for collection or your own delivery, lets regulars order without a middleman. It doesn’t need to be complicated: your menu, a basket, a time slot and a payment or pay-on-collection option.</p>

<h3>2. Make takeaway easy</h3>
<p>Many customers live close enough to collect. A clear “Order for collection” button on your website and Google listing, and orders by phone or WhatsApp, turn some delivery orders into commission-free takeaway.</p>

<h3>3. Price the apps honestly</h3>
<p>Many restaurants set slightly higher prices on delivery apps than in the restaurant or on direct orders, to cover the commission. Check your app contract first, then make the direct price the better deal.</p>

<h3>4. Tell customers there is a better way</h3>
<p>Your website, Google listing and Instagram should say clearly how to order directly. Where your contract allows it, a small card with your QR code in the bag invites repeat customers to order from you next time.</p>

<h3>5. Keep the apps for reach</h3>
<p>For many restaurants, apps bring customers who would never have found you. Treat them as a marketing channel with a cost, not as your whole delivery business.</p>

<h2>A quick checklist</h2>
<ul>
<li>Know your exact commission and your margin per dish</li>
<li>An order page on your website for collection or delivery</li>
<li>“Order for collection” on Google and Instagram</li>
<li>App prices that cover the commission, where your contract allows</li>
<li>Direct ordering promoted to repeat customers</li>
</ul>
<p>The same idea works for table bookings: see <a href="/blog/restaurant-bookings-without-commission">restaurant bookings without commission</a>. Online ordering is included in our Degustación package. Want to see how your own ordering page could look? Get a <a href="/demo">free demo within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'How can restaurants reduce delivery app commissions?', a: 'Keep the apps for new customers, but move repeat customers to direct ordering through your website, phone or WhatsApp, offer collection, and price app orders to cover the commission where your contract allows.' },
      { q: 'Can I charge different prices on Glovo or Just Eat?', a: 'Many restaurants set slightly higher prices on delivery apps to cover the commission. Check the terms of your contract with each platform first.' },
      { q: 'Should my restaurant leave the delivery apps?', a: 'Not necessarily. Apps can bring new customers. The saving comes from moving regulars to direct ordering, not from disappearing from the apps.' },
    ],
  },
  {
    ...base,
    id: 'seed-delivery-commissions-es',
    locale: 'es',
    slug: 'comisiones-de-glovo-y-just-eat',
    title: '¿Las comisiones de Glovo y Just Eat se comen tu margen? Así recuperas tus pedidos',
    metaTitle: 'Comisiones de Glovo y Just Eat: cómo recuperar tus pedidos',
    metaDescription: 'Cómo reducir las comisiones de Glovo, Just Eat y Uber Eats en tu restaurante: pedidos directos, recogida en local, precios y cuándo mantener las apps.',
    focusKeyword: 'comisiones de Glovo',
    excerpt: 'Las apps de delivery traen pedidos, pero la comisión de cada uno puede llevarse casi todo el beneficio. Así puedes pasar a tus clientes habituales al pedido directo sin perder alcance.',
    publishAt: '2027-01-15T09:15:00.000Z',
    updatedAt: '2027-01-15T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> no hace falta salir de Glovo, Just Eat o Uber Eats para reducir las comisiones de Glovo y compañía. Mantenlas para captar clientes nuevos y pasa a los que repiten al pedido directo: una página de pedidos sencilla o recogida en local por teléfono o WhatsApp. Ajusta los precios en las apps para cubrir la comisión y haz que pedirte directamente sea lo más fácil.</p>

<h2>Por qué duelen tanto las comisiones de Glovo y otras apps</h2>
<p>Las apps suelen cobrar un porcentaje de cada pedido y, según tu contrato y si ellas hacen el reparto, puede ser una parte grande del pedido. Con un plato de margen normal, te puede dejar poco o nada. Revisa en tu contrato el porcentaje exacto y haz la cuenta con tus tres platos más vendidos. El resultado suele explicar por qué el delivery da trabajo pero no da dinero.</p>
<p>Lo que más duele es pagarla por clientes que ya te conocen y piden cada semana.</p>

<h2>Cómo reducir las comisiones</h2>
<h3>1. Ofrece pedido directo</h3>
<p>Una página de pedidos en tu propia web, para recoger o con tu propio reparto, permite que los habituales pidan sin intermediarios. No tiene que ser complicada: tu carta, una cesta, una franja horaria y pago online o al recoger.</p>

<h3>2. Pon fácil la recogida</h3>
<p>Muchos clientes viven lo bastante cerca para recoger. Un botón claro de “Pedir para recoger” en tu web y en tu ficha de Google, y pedidos por teléfono o WhatsApp, convierten parte del delivery en pedidos sin comisión.</p>

<h3>3. Pon precios honestos en las apps</h3>
<p>Muchos restaurantes tienen precios algo más altos en las apps de delivery que en el local o en el pedido directo, para cubrir la comisión. Revisa antes tu contrato y haz que el precio directo sea el mejor.</p>

<h3>4. Cuéntale al cliente que hay una forma mejor</h3>
<p>Tu web, tu ficha de Google e Instagram deben explicar con claridad cómo pedirte directamente. Si tu contrato lo permite, una tarjeta con tu QR en la bolsa invita a los clientes que repiten a pedirte a ti la próxima vez.</p>

<h3>5. Mantén las apps para llegar a más gente</h3>
<p>A muchos restaurantes las apps les traen clientes que nunca les habrían encontrado. Trátalas como un canal de marketing con un coste, no como todo tu negocio de delivery.</p>

<h2>Lista rápida</h2>
<ul>
<li>Conoce tu comisión exacta y tu margen por plato</li>
<li>Una página de pedidos en tu web para recoger o repartir</li>
<li>“Pedir para recoger” en Google e Instagram</li>
<li>Precios en las apps que cubran la comisión, si tu contrato lo permite</li>
<li>El pedido directo, promocionado a los clientes que repiten</li>
</ul>
<p>Lo mismo funciona con las reservas de mesa: mira <a href="/es/blog/reservas-sin-comision-restaurante">reservas sin comisión</a>. Los pedidos online están incluidos en nuestro paquete Degustación. ¿Quieres ver cómo sería tu propia página de pedidos? Pide una <a href="/es/demo">demo gratis en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo puede un restaurante reducir las comisiones de Glovo y Just Eat?', a: 'Manteniendo las apps para clientes nuevos, pero pasando a los habituales al pedido directo por la web, teléfono o WhatsApp, ofreciendo recogida en local y ajustando los precios en las apps para cubrir la comisión si el contrato lo permite.' },
      { q: '¿Puedo poner precios distintos en Glovo o Just Eat?', a: 'Muchos restaurantes tienen precios algo más altos en las apps de delivery para cubrir la comisión. Revisa antes las condiciones de tu contrato con cada plataforma.' },
      { q: '¿Debe mi restaurante dejar las apps de delivery?', a: 'No necesariamente. Las apps pueden traer clientes nuevos. El ahorro viene de pasar a los habituales al pedido directo, no de desaparecer de las apps.' },
    ],
  },
]
