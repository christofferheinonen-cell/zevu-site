import type { Article } from '../types'

const group = 'website-cost'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const websiteCost: Article[] = [
  {
    ...base,
    id: 'seed-website-cost-en',
    locale: 'en',
    slug: 'restaurant-website-cost',
    title: 'How much does a restaurant website cost in Spain?',
    metaTitle: 'How Much Does a Restaurant Website Cost in Spain? (2027)',
    metaDescription: 'What a restaurant website costs in Spain: DIY builders, freelancers and agencies compared, the yearly running costs, and what you should get for the money.',
    focusKeyword: 'restaurant website cost',
    excerpt: 'Quotes for the same restaurant website can range from a few hundred euros to several thousand. Here’s what drives the price, what the running costs are, and how to tell a fair quote from a bad one.',
    publishAt: '2026-12-21T09:10:00.000Z',
    updatedAt: '2026-12-28T12:34:00.000Z',
    body: `
<p><strong>Short answer:</strong> in Spain, the typical restaurant website cost is between about 900 € and 3,000 € + IVA to build, plus somewhere between 100 € and 500 € a year to keep online and up to date. A DIY website builder costs less in cash but more in your own time. Large agencies often quote well above that range.</p>
<p>The spread is wide because “a website” can mean very different things. This guide explains what moves the price, so you can compare quotes properly.</p>

<h2>The three ways to get a restaurant website</h2>
<h3>1. Do it yourself with a website builder</h3>
<p>Builders such as Wix, Squarespace or WordPress.com charge a monthly subscription, often in the range of 15 € to 40 € a month for a plan with your own domain. The software is cheap. Your time is not: expect several evenings to get something you are happy with, and more every time the menu changes.</p>
<p>This works when you enjoy it, have good photos already, and only need a single page with hours, location and a menu.</p>

<h3>2. A freelancer or small studio</h3>
<p>Typically somewhere between 700 € and 3,000 € for the build, depending on the number of pages, languages and features. This is where most independent restaurants end up, because you get a site designed for your place without paying for an agency’s overheads.</p>

<h3>3. An agency</h3>
<p>Often 3,000 € and up. Worth it for groups with several venues, a full brand identity project, or online ordering built from scratch. For a single restaurant, much of that budget goes on process rather than on the website your guests see.</p>

<h2>What drives the restaurant website cost</h2>
<ul>
<li><strong>Number of pages.</strong> A one-page site with menu, hours and a booking button costs far less than a six-page site with events, private dining and a story page.</li>
<li><strong>Languages.</strong> In most of Spain you want Spanish and English at minimum. Each extra language adds translation and checking.</li>
<li><strong>Menu as a real web page.</strong> A proper digital menu with allergens takes more work than uploading a PDF, and it is worth it.</li>
<li><strong>Bookings and ordering.</strong> Connecting the booking system you already use is simple. Online ordering, gift cards or a shop add real cost.</li>
<li><strong>Custom design vs template.</strong> A fully custom design takes longer than adapting a proven layout.</li>
<li><strong>Photography.</strong> Not part of the website price, but often the thing that makes the biggest difference.</li>
</ul>

<h2>The running costs people forget</h2>
<p>The build is a one-off. The website also needs a domain (usually 10 € to 20 € a year), hosting, security updates, backups and someone to make changes when the menu or hours change. Some studios include this in a monthly plan, others charge per change. Ask before you sign, because a cheap build with expensive changes can cost more over two years than a fair price with a small monthly plan. We cover this in our list of <a href="/blog/hiring-restaurant-web-designer">questions to ask a web designer</a>.</p>

<h2>What our prices look like</h2>
<p>To give you a concrete reference, these are our fixed packages, all with English and Spanish versions and Google Business Profile setup included:</p>
<ul>
<li><strong>La Tapa, 990 € + IVA:</strong> a single page with menu, hours, location and a booking or WhatsApp button.</li>
<li><strong>El Menú, 1,690 € + IVA:</strong> up to six pages, a digital menu with allergens, online bookings and an events section.</li>
<li><strong>Degustación, from 2,900 € + IVA:</strong> fully custom design, ordering or gift cards, and extra languages.</li>
<li><strong>Care plan, 39 € + IVA a month:</strong> hosting, security, backups and small changes, with no minimum term.</li>
</ul>
<p>If your restaurant is in Málaga, see our page on <a href="/restaurant-website-design-malaga">restaurant website design in Málaga</a>.</p>

<h2>How to spot a bad quote</h2>
<ul>
<li>No fixed price, only an hourly rate with no estimate.</li>
<li>The domain is registered in the agency’s name, not yours.</li>
<li>Changes to the menu or hours are charged one by one, with no plan.</li>
<li>No mention of mobile speed, languages or how Google will find the site.</li>
<li>You can’t see the design until you have paid most of the price.</li>
</ul>
<p>That last one is why we offer a <a href="/demo">free demo of your new website within 24 hours</a>: you see what you would get before you pay anything.</p>
`,
    faqs: [
      { q: 'How much does a restaurant website cost in Spain?', a: 'A professional website for a restaurant usually costs between about 900 € and 3,000 € + IVA to build, plus around 100 € to 500 € a year for domain, hosting and updates. DIY builders cost less in cash but take your own time.' },
      { q: 'Are website prices in Spain quoted with or without IVA?', a: 'Business services are usually quoted without IVA, written as “+ IVA”. IVA is 21 % on top, which a restaurant can normally deduct like any other business expense.' },
      { q: 'Is a website builder like Wix enough for a restaurant?', a: 'It can be, for a simple one-page site if you have good photos and the time to maintain it. Most owners find the time cost, not the subscription, is what makes it expensive.' },
      { q: 'Who should own the domain?', a: 'You. Always register the domain in the restaurant’s or your own name, even if someone else builds the website, so you can move it whenever you want.' },
    ],
  },
  {
    ...base,
    id: 'seed-website-cost-es',
    locale: 'es',
    slug: 'cuanto-cuesta-pagina-web-restaurante',
    title: '¿Cuánto cuesta una página web para un restaurante?',
    metaTitle: '¿Cuánto cuesta una página web para un restaurante? (2027)',
    metaDescription: 'Cuánto cuesta una página web para un restaurante en España: hacerla tú, freelance o agencia, los costes anuales y qué deberías recibir por tu dinero.',
    focusKeyword: 'cuánto cuesta una página web para un restaurante',
    excerpt: 'Los presupuestos para la misma web de restaurante van de unos cientos de euros a varios miles. Te explicamos qué hace subir el precio, cuánto cuesta mantenerla y cómo distinguir un presupuesto justo de uno malo.',
    publishAt: '2026-12-21T09:15:00.000Z',
    updatedAt: '2026-12-28T12:34:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> ¿cuánto cuesta una página web para un restaurante en España? Una web profesional para un restaurante, bar o cafetería suele costar entre unos 900 € y 3.000 € + IVA, más entre 100 € y 500 € al año para mantenerla online y al día. Un creador de webs para hacerla tú mismo cuesta menos dinero pero mucho más tiempo. Las agencias grandes suelen pedir bastante más.</p>
<p>La diferencia es tan grande porque “una web” puede significar cosas muy distintas. Esta guía explica qué hace subir el precio, para que puedas comparar presupuestos con criterio.</p>

<h2>Las tres formas de tener la web de tu restaurante</h2>
<h3>1. Hacerla tú con un creador de webs</h3>
<p>Herramientas como Wix, Squarespace o WordPress.com cobran una cuota mensual, normalmente entre 15 € y 40 € al mes con dominio propio. El programa es barato. Tu tiempo no: cuenta con varias noches para conseguir algo que te guste, y más cada vez que cambie la carta.</p>
<p>Funciona si te gusta hacerlo, ya tienes buenas fotos y solo necesitas una página con horario, ubicación y carta.</p>

<h3>2. Un freelance o un estudio pequeño</h3>
<p>Normalmente entre 700 € y 3.000 € por hacer la web, según el número de páginas, idiomas y funciones. Es la opción de la mayoría de restaurantes independientes, porque tienes una web pensada para tu local sin pagar la estructura de una agencia.</p>

<h3>3. Una agencia</h3>
<p>A menudo desde 3.000 € en adelante. Compensa para grupos con varios locales, un proyecto de marca completo o pedidos online hechos a medida. Para un solo restaurante, buena parte de ese presupuesto se va en procesos y no en la web que ven tus clientes.</p>

<h2>Qué hace subir el precio de la web</h2>
<ul>
<li><strong>Número de páginas.</strong> Una web de una página con carta, horario y botón de reservar cuesta mucho menos que una de seis páginas con eventos, grupos e historia del local.</li>
<li><strong>Idiomas.</strong> En casi toda España necesitas al menos español e inglés. Cada idioma extra suma traducción y revisión.</li>
<li><strong>Carta como página web.</strong> Una carta digital de verdad, con alérgenos, da más trabajo que subir un PDF, y merece la pena.</li>
<li><strong>Reservas y pedidos.</strong> Conectar el sistema de reservas que ya usas es sencillo. Pedidos online, tarjetas regalo o tienda suman coste real.</li>
<li><strong>Diseño a medida o plantilla.</strong> Un diseño totalmente a medida lleva más tiempo que adaptar una estructura que ya funciona.</li>
<li><strong>Fotografía.</strong> No entra en el precio de la web, pero suele ser lo que más diferencia marca.</li>
</ul>

<h2>Los costes anuales que se olvidan</h2>
<p>Hacer la web se paga una vez. Después necesita un dominio (normalmente entre 10 € y 20 € al año), alojamiento, actualizaciones de seguridad, copias de seguridad y alguien que haga cambios cuando cambian la carta o el horario. Algunos estudios lo incluyen en una cuota mensual y otros cobran cada cambio. Pregúntalo antes de firmar: una web barata con cambios caros puede salir más cara en dos años que un precio justo con una cuota pequeña. En otra guía reunimos las <a href="/es/blog/diseno-web-para-restaurantes">preguntas que debes hacer antes de contratar el diseño web</a>.</p>

<h2>Nuestros precios, como referencia</h2>
<p>Para que tengas una referencia concreta, estos son nuestros paquetes cerrados, todos con versión en español e inglés y configuración de la ficha de Google Business:</p>
<ul>
<li><strong>La Tapa, 990 € + IVA:</strong> una página con carta, horario, ubicación y botón de reserva o WhatsApp.</li>
<li><strong>El Menú, 1.690 € + IVA:</strong> hasta seis páginas, carta digital con alérgenos, reservas online y sección de eventos.</li>
<li><strong>Degustación, desde 2.900 € + IVA:</strong> diseño totalmente a medida, pedidos o tarjetas regalo e idiomas adicionales.</li>
<li><strong>Mantenimiento, 39 € + IVA al mes:</strong> alojamiento, seguridad, copias de seguridad y pequeños cambios, sin permanencia.</li>
</ul>
<p>Si tu restaurante está en Málaga, mira nuestra página de <a href="/es/diseno-web-restaurantes-malaga">diseño web para restaurantes en Málaga</a>.</p>

<h2>Cómo detectar un mal presupuesto</h2>
<ul>
<li>No hay precio cerrado, solo una tarifa por hora sin estimación.</li>
<li>El dominio queda a nombre de la agencia, no a tu nombre.</li>
<li>Cada cambio en la carta o el horario se cobra aparte, sin cuota.</li>
<li>No se habla de velocidad en el móvil, idiomas ni de cómo te encontrará Google.</li>
<li>No ves el diseño hasta haber pagado la mayor parte.</li>
</ul>
<p>Por eso último ofrecemos una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>: ves lo que tendrías antes de pagar nada.</p>
`,
    faqs: [
      { q: '¿Cuánto cuesta una página web para un restaurante?', a: 'Una web profesional para un restaurante suele costar entre unos 900 € y 3.000 € + IVA, más entre 100 € y 500 € al año de dominio, alojamiento y cambios. Hacerla tú con un creador de webs cuesta menos dinero pero más tiempo.' },
      { q: '¿Los precios de las webs se dan con o sin IVA?', a: 'Los servicios a empresas se suelen dar sin IVA, indicado como “+ IVA”. El IVA es un 21 % adicional, que un restaurante normalmente puede deducirse como cualquier otro gasto del negocio.' },
      { q: '¿Basta con Wix para la web de un restaurante?', a: 'Puede bastar para una web sencilla de una página si tienes buenas fotos y tiempo para mantenerla. A la mayoría lo que le sale caro no es la cuota, sino las horas.' },
      { q: '¿A nombre de quién debe estar el dominio?', a: 'Al tuyo. Registra siempre el dominio a nombre del restaurante o al tuyo, aunque otra persona haga la web, para poder llevártelo cuando quieras.' },
    ],
  },
]
