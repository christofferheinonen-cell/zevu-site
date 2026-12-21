import type { Article } from '../types'

const group = 'bar-customers'
const base = { group, sector: 'bars' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const barCustomers: Article[] = [
  {
    ...base,
    id: 'seed-bar-customers-en',
    locale: 'en',
    slug: 'attract-customers-to-a-bar',
    title: 'How to attract customers to a bar on weeknights',
    metaTitle: 'How to Attract Customers to a Bar on Weeknights',
    metaDescription: 'How to attract customers to a bar from Monday to Thursday: a reason to come, a fixed weekly calendar, a good happy hour, and making sure people hear about it.',
    focusKeyword: 'attract customers to a bar',
    excerpt: 'Friday sells itself. Tuesday needs a reason. Here’s how to build a weekly rhythm that brings people back, and how to make sure they know what’s on tonight.',
    publishAt: '2026-12-28T09:20:00.000Z',
    updatedAt: '2026-12-28T09:20:00.000Z',
    body: `
<p><strong>Short answer:</strong> to attract customers to a bar on weeknights, give each quiet night one clear reason to come, repeat it every week so it becomes a habit, and put “what’s on tonight” where people decide: Google, Instagram stories and your website. A bar that is predictable in a good way gets regulars.</p>

<h2>Build a weekly calendar</h2>
<p>One fixed thing per quiet night, the same every week:</p>
<ul>
<li><strong>Monday:</strong> industry night for people who work in hospitality</li>
<li><strong>Tuesday:</strong> quiz or board games</li>
<li><strong>Wednesday:</strong> live acoustic music or a DJ</li>
<li><strong>Thursday:</strong> a new cocktail or a tasting</li>
</ul>
<p>Consistency beats creativity. People plan around things they know will happen.</p>

<h2>Happy hour, done right</h2>
<p>A happy hour works best when it has a clear start and end, a short list, and a reason to stay afterwards: food, music, or a good table. Avoid running it so long that it becomes your normal price.</p>

<h2>Food keeps people longer</h2>
<p>A short menu of good raciones turns “one drink” into an evening. It also helps you show up when people search for places to eat, not just to drink.</p>

<h2>Groups fill quiet nights</h2>
<p>Birthdays, teams, sports clubs and language exchanges are flexible about the day. Offer a reserved area or a drinks package if they choose a weeknight, and make it easy to enquire online.</p>

<h2>Tell people, every time</h2>
<ul>
<li><strong>Google:</strong> exact hours, recent photos of the bar at night, and your weekly events as posts.</li>
<li><strong>Instagram:</strong> a story on the day, not just a post when you launch.</li>
<li><strong>Your website:</strong> a “This week” section with the calendar and a way to book a table or a group.</li>
<li><strong>WhatsApp:</strong> with permission, a short message to regulars on quiet nights.</li>
</ul>
<p>For more ideas that work for restaurants and bars alike, see <a href="/blog/restaurant-empty-on-weekdays">9 ideas for quiet weekdays</a>. And our guide to <a href="/blog/bar-website">what a bar website needs</a> covers the online side.</p>
<h2>How to attract customers to a bar: a checklist</h2>
<ul>
<li>One fixed reason to come on each quiet night</li>
<li>The same calendar every week, for at least a month</li>
<li>A happy hour with a clear start, end and short list</li>
<li>A short food menu that keeps people for a second round</li>
<li>A reserved area or package for groups on weeknights</li>
<li>Tonight’s plan on Google, Instagram stories and your website</li>
<li>Covers counted per night, so you know what works</li>
</ul>
<p>Want a website that shows what’s on tonight and takes group bookings? Get a <a href="/demo">free demo within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'How can I get more customers into my bar on weeknights?', a: 'Give each quiet night one fixed reason to come, such as a quiz, live music or a tasting, repeat it weekly, and promote it on Google, Instagram and your website on the day.' },
      { q: 'Does happy hour bring more customers to a bar?', a: 'It can, if it has a clear start and end, a short list, and a reason to stay afterwards, like food or music.' },
      { q: 'Do bars need a website?', a: 'Yes. People check hours, events and drinks before going out, and Google links to your website from your listing.' },
    ],
  },
  {
    ...base,
    id: 'seed-bar-customers-es',
    locale: 'es',
    slug: 'atraer-clientes-a-un-bar',
    title: 'Cómo atraer clientes a un bar entre semana',
    metaTitle: 'Cómo atraer clientes a un bar entre semana',
    metaDescription: 'Cómo atraer clientes a un bar de lunes a jueves: un motivo para venir, un calendario semanal fijo, un happy hour bien hecho y que la gente se entere.',
    focusKeyword: 'atraer clientes a un bar',
    excerpt: 'El viernes se vende solo. El martes necesita un motivo. Así puedes crear un ritmo semanal que haga volver a la gente, y que sepa qué hay esta noche.',
    publishAt: '2026-12-28T09:25:00.000Z',
    updatedAt: '2026-12-28T09:25:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para atraer clientes a un bar entre semana, dale a cada noche floja un motivo claro, repítelo cada semana para que se convierta en costumbre y pon “qué hay esta noche” donde la gente decide: Google, las historias de Instagram y tu web. Un bar previsible, en el buen sentido, tiene habituales.</p>

<h2>Crea un calendario semanal</h2>
<p>Una cosa fija por noche floja, igual cada semana:</p>
<ul>
<li><strong>Lunes:</strong> noche para quien trabaja en hostelería</li>
<li><strong>Martes:</strong> concurso o juegos de mesa</li>
<li><strong>Miércoles:</strong> música acústica en directo o DJ</li>
<li><strong>Jueves:</strong> un cóctel nuevo o una cata</li>
</ul>
<p>La constancia gana a la creatividad. La gente se organiza alrededor de lo que sabe que va a pasar.</p>

<h2>Un happy hour bien hecho</h2>
<p>El happy hour funciona mejor con una hora clara de inicio y fin, una lista corta y un motivo para quedarse después: comida, música o una buena mesa. No lo alargues tanto que se convierta en tu precio normal.</p>

<h2>La comida alarga la noche</h2>
<p>Una carta corta de buenas raciones convierte “una copa” en una noche. Además te ayuda a aparecer cuando la gente busca dónde comer, no solo dónde beber.</p>

<h2>Los grupos llenan las noches flojas</h2>
<p>Cumpleaños, equipos, clubes deportivos e intercambios de idiomas son flexibles con el día. Ofréceles una zona reservada o un paquete de bebidas si eligen un día entre semana, y pon fácil consultarlo online.</p>

<h2>Cuéntalo, cada vez</h2>
<ul>
<li><strong>Google:</strong> horario exacto, fotos recientes del bar de noche y tus eventos semanales como publicaciones.</li>
<li><strong>Instagram:</strong> una historia el mismo día, no solo una publicación al lanzarlo.</li>
<li><strong>Tu web:</strong> una sección “Esta semana” con el calendario y una forma de reservar mesa o grupo.</li>
<li><strong>WhatsApp:</strong> con permiso, un mensaje corto a los habituales en las noches flojas.</li>
</ul>
<p>Para más ideas que sirven a restaurantes y bares, mira <a href="/es/blog/restaurante-vacio-entre-semana">9 ideas para entre semana</a>. Y nuestra guía sobre <a href="/es/blog/web-para-bares">qué necesita la web de un bar</a> cubre la parte online.</p>
<h2>Cómo atraer clientes a un bar: lista rápida</h2>
<ul>
<li>Un motivo fijo para venir cada noche floja</li>
<li>El mismo calendario cada semana, durante al menos un mes</li>
<li>Un happy hour con inicio, fin y lista corta</li>
<li>Una carta corta de comida que alargue la noche</li>
<li>Zona reservada o paquete para grupos entre semana</li>
<li>El plan de esta noche en Google, historias de Instagram y tu web</li>
<li>Clientes contados por noche, para saber qué funciona</li>
</ul>
<p>¿Quieres una web que enseñe qué hay esta noche y reciba reservas de grupo? Pide una <a href="/es/demo">demo gratis en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo consigo más clientes en mi bar entre semana?', a: 'Dando a cada noche floja un motivo fijo, como un concurso, música en directo o una cata, repitiéndolo cada semana y anunciándolo el mismo día en Google, Instagram y tu web.' },
      { q: '¿El happy hour atrae más clientes a un bar?', a: 'Puede, si tiene una hora clara de inicio y fin, una lista corta y un motivo para quedarse después, como comida o música.' },
      { q: '¿Necesita web un bar?', a: 'Sí. La gente mira horario, eventos y carta de copas antes de salir, y Google enlaza tu web desde tu ficha.' },
    ],
  },
]
