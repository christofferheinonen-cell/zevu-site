import type { Article } from '../types'

const group = 'low-season'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const lowSeason: Article[] = [
  {
    ...base,
    id: 'seed-low-season-en',
    locale: 'en',
    slug: 'restaurant-low-season',
    title: 'Restaurant low season: how to fill tables when the tourists leave',
    metaTitle: 'Restaurant Low Season: How to Fill Tables in Winter',
    metaDescription: 'Restaurant low season in Spain: how to win over locals and residents, keep regulars coming back and make sure people can find you while the tourists are away.',
    focusKeyword: 'restaurant low season',
    excerpt: 'When the tourists go home, the places that stay full are the ones locals already think of first. Here’s how to get on that list, starting this winter.',
    publishAt: '2026-12-21T12:03:00.000Z',
    updatedAt: '2026-12-28T12:24:00.000Z',
    body: `
<p><strong>Short answer:</strong> the restaurant low season is won with locals, residents and regulars, not with tourists. Give them a reason to come on an ordinary Tuesday, make sure they can find you and book in seconds, and tell them clearly when you are open. Most quiet winters come from people forgetting you exist, not from people disliking you.</p>

<h2>Know who is still around</h2>
<p>From roughly November to March, much of coastal Spain changes audience. The people who remain are neighbours, people who work nearby, year-round foreign residents and a smaller number of off-season visitors. They behave differently from summer tourists: they come back, they talk, and they care about value and atmosphere more than the view.</p>
<p>So the question for the restaurant low season is not “how do I find new tourists” but “why would someone who lives here choose us this week?” <a href="/blog/attract-tourists-to-your-restaurant">Attracting tourists</a> is mostly a job for the busier months.</p>

<h2>Give locals a reason to come back</h2>
<ul>
<li><strong>A strong menú del día.</strong> For people who work nearby, it is the easiest habit to build. Keep it good, fairly priced and posted online every day.</li>
<li><strong>A winter dish or menu.</strong> Stews, a calçotada, a seasonal tasting menu. Something new gives regulars a reason to return and gives you something to post.</li>
<li><strong>One fixed weekly event.</strong> Quiz night, live music, a wine tasting, a set menu for two. The same night every week works better than random one-offs.</li>
<li><strong>A small thank-you for regulars.</strong> Recognition works better than discounts: a name remembered, a dessert on the house now and then.</li>
</ul>

<h2>Make sure people can find you</h2>
<p>In winter, more decisions are made at home on a phone, and more people check whether you are open before they leave the house. Three things matter more than usual:</p>
<ul>
<li><strong>Your Google listing.</strong> Correct winter hours, recent photos, and the menú del día in your posts. A listing that looks abandoned in January loses to one that looks alive. Our guide to <a href="/blog/restaurant-on-google-maps">getting your restaurant on Google Maps</a> covers the setup.</li>
<li><strong>Your website.</strong> Winter hours on the homepage, the current menu as a real page, and a booking button within reach of a thumb.</li>
<li><strong>A clear message if you close.</strong> If you take a holiday or close on Mondays, say so everywhere. Guests who find a closed door rarely give you a second chance.</li>
</ul>

<h2>Use the quiet weeks well</h2>
<p>Low season is also the best time to fix the things you have no time for in August: new photos, an updated menu with allergens, a better website, a cleaned-up Google listing. Whatever you improve now is ready when the busy months start again.</p>

<h2>A restaurant low season checklist</h2>
<ul>
<li>Winter hours updated on Google, your website and Instagram</li>
<li>A menú del día or winter menu, posted online and kept current</li>
<li>One recurring weekly event</li>
<li>Recent photos on your Google listing</li>
<li>Booking in one tap from your website and Google</li>
<li>Closures announced in advance, everywhere</li>
</ul>
<p>If your website is part of what needs fixing this winter, get a <a href="/demo">free demo of your new website within 24 hours</a>. You only pay if you like it. For quiet midweek nights in particular, see our ideas for a <a href="/blog/restaurant-empty-on-weekdays">restaurant that is empty on weekdays</a>.</p>
`,
    faqs: [
      { q: 'How can a restaurant get more customers in the low season?', a: 'Focus on locals, residents and regulars: a strong menú del día, a winter menu, one fixed weekly event, correct winter hours on Google and an easy way to book online.' },
      { q: 'Should I close my restaurant in the low season?', a: 'It depends on your costs and your local trade. If you close or reduce hours, announce it clearly on Google, your website and social media so guests don’t arrive to a closed door.' },
      { q: 'Do discounts work in the low season?', a: 'Sometimes, but they can train guests to wait for them. A good-value set menu or a recurring event usually builds a more lasting habit than a discount.' },
    ],
  },
  {
    ...base,
    id: 'seed-low-season-es',
    locale: 'es',
    slug: 'restaurante-en-temporada-baja',
    title: 'Cómo llenar tu restaurante en temporada baja',
    metaTitle: 'Cómo llenar tu restaurante en temporada baja',
    metaDescription: 'Ideas para llenar un restaurante en temporada baja: atraer a vecinos y residentes, que vuelvan los habituales y que te encuentren mientras no hay turistas.',
    focusKeyword: 'restaurante en temporada baja',
    excerpt: 'Cuando se van los turistas, los locales que siguen llenos son los que la gente de la zona tiene en mente. Así puedes entrar en esa lista, empezando este invierno.',
    publishAt: '2026-12-21T12:09:00.000Z',
    updatedAt: '2026-12-28T12:24:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> un restaurante en temporada baja se llena con vecinos, residentes y habituales, no con turistas. Dales un motivo para venir un martes cualquiera, haz que te encuentren y reserven en segundos, y diles con claridad cuándo abres. La mayoría de inviernos flojos vienen de que la gente se olvida de ti, no de que no le gustes.</p>

<h2>Conoce a quién sigue aquí</h2>
<p>Más o menos de noviembre a marzo, buena parte de la costa cambia de público. Quedan los vecinos, la gente que trabaja cerca, los residentes extranjeros que viven todo el año y algunos visitantes fuera de temporada. Se comportan distinto que el turista de verano: repiten, recomiendan y valoran más la relación calidad precio y el ambiente que las vistas.</p>
<p>Así que la pregunta no es “cómo encuentro turistas nuevos”, sino “por qué alguien que vive aquí nos elegiría esta semana”. <a href="/es/blog/atraer-turistas-restaurante">Atraer turistas</a> es más bien tarea de los meses fuertes.</p>

<h2>Dale a la gente de la zona un motivo para volver</h2>
<ul>
<li><strong>Un buen menú del día.</strong> Para quien trabaja cerca es la costumbre más fácil de crear. Que sea bueno, con precio justo y publicado online cada día.</li>
<li><strong>Un plato o menú de invierno.</strong> Guisos, una calçotada, un menú degustación de temporada. Algo nuevo da a los habituales un motivo para volver y a ti algo que publicar.</li>
<li><strong>Un evento fijo cada semana.</strong> Concurso, música en directo, una cata, un menú para dos. El mismo día cada semana funciona mejor que eventos sueltos.</li>
<li><strong>Un detalle con los habituales.</strong> El reconocimiento funciona mejor que los descuentos: recordar un nombre, invitar al postre de vez en cuando.</li>
</ul>

<h2>Haz que te encuentren</h2>
<p>En invierno se decide más desde casa con el móvil, y más gente comprueba si estás abierto antes de salir. Tres cosas importan más de lo normal:</p>
<ul>
<li><strong>Tu ficha de Google.</strong> Horario de invierno correcto, fotos recientes y el menú del día en tus publicaciones. Una ficha que parece abandonada en enero pierde frente a una que parece viva. Lo explicamos en la guía para <a href="/es/blog/aparecer-en-google-maps">aparecer en Google Maps</a>.</li>
<li><strong>Tu web.</strong> El horario de invierno en la portada, la carta actual como página de verdad y el botón de reservar a mano.</li>
<li><strong>Un aviso claro si cierras.</strong> Si te vas de vacaciones o cierras los lunes, dilo en todas partes. Quien se encuentra la persiana bajada rara vez te da otra oportunidad.</li>
</ul>

<h2>Aprovecha las semanas tranquilas</h2>
<p>La temporada baja es también el mejor momento para arreglar lo que en agosto no da tiempo: fotos nuevas, la carta actualizada con alérgenos, una web mejor, la ficha de Google ordenada. Lo que mejores ahora estará listo cuando vuelvan los meses fuertes.</p>

<h2>Lista para tu restaurante en temporada baja</h2>
<ul>
<li>Horario de invierno actualizado en Google, la web e Instagram</li>
<li>Menú del día o carta de invierno, publicado online y al día</li>
<li>Un evento semanal fijo</li>
<li>Fotos recientes en tu ficha de Google</li>
<li>Reservar con un toque desde la web y desde Google</li>
<li>Cierres avisados con antelación, en todas partes</li>
</ul>
<p>Si tu web es parte de lo que toca arreglar este invierno, pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. Solo pagas si te gusta. Para las noches flojas entre semana, mira nuestras ideas para un <a href="/es/blog/restaurante-vacio-entre-semana">restaurante vacío entre semana</a>.</p>
`,
    faqs: [
      { q: '¿Cómo puede un restaurante conseguir clientes en temporada baja?', a: 'Centrándose en vecinos, residentes y habituales: un buen menú del día, una carta de invierno, un evento fijo cada semana, el horario de invierno correcto en Google y una forma fácil de reservar online.' },
      { q: '¿Debo cerrar mi restaurante en temporada baja?', a: 'Depende de tus costes y del movimiento de tu zona. Si cierras o reduces horario, avísalo con claridad en Google, en tu web y en redes para que nadie se encuentre la persiana bajada.' },
      { q: '¿Funcionan los descuentos en temporada baja?', a: 'A veces, pero pueden acostumbrar al cliente a esperarlos. Un menú con buena relación calidad precio o un evento fijo suele crear una costumbre más duradera.' },
    ],
  },
]
