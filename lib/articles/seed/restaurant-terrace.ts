import type { Article } from '../types'

const group = 'restaurant-terrace'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const restaurantTerrace: Article[] = [
  {
    ...base,
    id: 'seed-restaurant-terrace-en',
    locale: 'en',
    slug: 'fill-your-terrace-restaurant',
    title: 'How to fill your terrace, from the first sunny day to the last',
    metaTitle: 'How to Fill Your Terrace: Ideas for Restaurants and Bars',
    metaDescription: 'How to fill your terrace at your restaurant or bar: let people know you have one, sell the quiet hours, serve faster and have a plan for wind, sun and rain.',
    focusKeyword: 'fill your terrace',
    excerpt: 'A sunny Saturday fills any terrace. Tuesday at five is another story. Here’s what you can prepare in January so that your outdoor tables earn more this spring.',
    publishAt: '2027-01-16T09:10:00.000Z',
    updatedAt: '2027-01-16T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> to fill your terrace, first make sure people know you have one: show it on Google, on your website and in your photos. Then give them a reason to come at the hours when it’s empty, make ordering outside quick, and prepare for sun, wind and rain. Start in winter, so everything is ready for the first warm weekend.</p>

<h2>Tell people it exists</h2>
<p>When the sun comes out, people search for “restaurant with terrace” or “terrace near me”. Check that you appear:</p>
<ul>
<li>In your Google listing, look for the options about outdoor seating and tick the ones that apply</li>
<li>Upload three photos of the terrace: one in daylight, one in the evening with the lights on, one with people on it</li>
<li>On your website, write the word “terrace” and say what it’s like: sea view, quiet square, shade at midday, dogs welcome</li>
<li>Say whether guests can book a table outside or if it’s first come, first served</li>
</ul>
<p>If your Google listing needs more than that, follow <a href="/blog/restaurant-on-google-maps">how to get your restaurant on Google Maps</a>.</p>

<h2>Look at it from across the street</h2>
<p>Cross the road at five in the afternoon and look at your terrace as a stranger. Would you sit there? The usual problems are cheap to solve:</p>
<ul>
<li>Dirty tables from the last guests. Clear them first, even before you take a new order</li>
<li>Chairs that wobble or a parasol with a torn edge</li>
<li>No menu in sight, so people don’t know what you serve or what it costs</li>
<li>Rubbish bins, delivery boxes or an ashtray that nobody has emptied</li>
</ul>
<p>An empty terrace also puts people off. When the first guests of the afternoon arrive, offer them a table that can be seen from the street.</p>

<h2>Fill your terrace at the quiet hours</h2>
<p>You don’t need help on Saturday at two. Look at when it’s empty and offer something that fits the time of day:</p>
<h3>Mid-morning</h3>
<p>Toast, juice and coffee at one price. A table in the sun is a good place to work or meet a friend.</p>
<h3>Between lunch and dinner</h3>
<p>A short menu your kitchen can manage with one person: cold dishes, a cheese board, cake. Visitors walk past hungry at five and find most kitchens closed.</p>
<h3>Before dinner</h3>
<p>A vermouth or a glass of wine with a small tapa. Give it a name and a time, so people can say “shall we go for the seven o’clock vermouth?”</p>
<h3>Sunday evening</h3>
<p>One guitar and a short menu can do more than a discount. Check the noise rules with your town hall first.</p>
<p>There are more ideas in our guide to <a href="/blog/restaurant-promotions-without-discounts">restaurant promotions without discounts</a>.</p>

<h2>Serve outside faster</h2>
<p>A terrace earns money when tables change hands. Guests who wait ten minutes to order and another ten to pay take up a table without spending.</p>
<ul>
<li>Give the terrace its own waiter at busy times, so nobody is “just coming” from inside</li>
<li>Keep cutlery, napkins and menus outside, to save trips</li>
<li>Bring the card reader with the bill</li>
<li>Offer a shorter menu outside if the kitchen is far away</li>
</ul>
<p>Put a menu with a QR code on the table for a quick second round, and keep paper menus for those who prefer them.</p>

<h2>Have a plan for the weather</h2>
<p>Decide before it happens what you’ll do in each case:</p>
<ul>
<li><strong>Strong sun:</strong> parasols, water on the table, and a word to guests who booked the sunny side</li>
<li><strong>Wind:</strong> who closes the parasols and when. A flying parasol can hurt someone</li>
<li><strong>Rain:</strong> how many outdoor bookings you can move inside. Don’t accept more than that without warning people</li>
<li><strong>Cold evenings:</strong> a basket of blankets costs little and can win you weeks in spring and autumn</li>
</ul>
<p>Write a message you can send to everyone with an outdoor booking: “It looks like rain tonight. Can we keep you a table inside?” They will appreciate it.</p>

<h2>Check your permit now</h2>
<p>In Spain, the town hall decides how many tables you can put out, where, until what time and how much you pay. Rules change from one town to the next, and some change every year. Ask in January about renewals, heaters, awnings and music. If you hear about it in April, you may lose the first good weeks.</p>

<h2>What to do in January</h2>
<ul>
<li>Ask about your permit and the opening hours for the terrace</li>
<li>Repair or replace chairs, parasols and lights</li>
<li>Choose one offer for one quiet hour</li>
<li>Look for good terrace photos from last summer</li>
<li>Add the terrace to your website and Google</li>
</ul>
<p>Then, on the first sunny Friday, post a photo of the table in the sun with the words “We’re outside”. If you want people who search for a terrace to find yours, get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'How can I attract more people to my restaurant terrace?', a: 'Show it on Google and your website with recent photos, keep it clean and visible from the street, and offer something specific at the hours when it’s empty.' },
      { q: 'Should guests be able to book a table on the terrace?', a: 'You can take bookings if you have enough tables inside to move guests when it rains. Otherwise, keep part of the terrace for people who walk in and explain the rule clearly.' },
      { q: 'Do I need a permit for a restaurant terrace in Spain?', a: 'If it’s on public land, yes. The town hall sets the number of tables, the hours and the fee, so ask yours early in the year.' },
    ],
  },
  {
    ...base,
    id: 'seed-restaurant-terrace-es',
    locale: 'es',
    slug: 'llenar-la-terraza-restaurante',
    title: 'Cómo llenar la terraza de tu restaurante, del primer día de sol al último',
    metaTitle: 'Cómo llenar la terraza de tu restaurante o bar',
    metaDescription: 'Cómo llenar la terraza de tu restaurante o bar: que se sepa que la tienes, vender las horas flojas, servir más rápido y un plan para el sol y la lluvia.',
    focusKeyword: 'llenar la terraza',
    excerpt: 'Un sábado de sol llena cualquier terraza. Un martes a las cinco es otra historia. Esto es lo que puedes preparar en enero para que tus mesas de fuera rindan más en primavera.',
    publishAt: '2027-01-16T09:15:00.000Z',
    updatedAt: '2027-01-16T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para llenar la terraza, lo primero es que se sepa que la tienes: enséñala en Google, en tu web y en tus fotos. Después, da un motivo para venir a las horas en que está vacía, haz que pedir fuera sea rápido y prepárate para el sol, el viento y la lluvia. Empieza en invierno y lo tendrás todo listo para el primer fin de semana de calor.</p>

<h2>Que se sepa que existe</h2>
<p>Cuando sale el sol, la gente busca “restaurante con terraza” o “terraza cerca de mí”. Comprueba que apareces:</p>
<ul>
<li>En tu ficha de Google, busca las opciones de terraza y mesas al aire libre y marca las que correspondan</li>
<li>Sube tres fotos: una de día, otra al anochecer con las luces encendidas y otra con gente</li>
<li>En tu web, escribe la palabra “terraza” y cuenta cómo es: vistas al mar, plaza tranquila, sombra a mediodía, se admiten perros</li>
<li>Di si se puede reservar mesa fuera o si es por orden de llegada</li>
</ul>
<p>Si tu ficha de Google necesita algo más, sigue la guía para <a href="/es/blog/aparecer-en-google-maps">aparecer en Google Maps</a>.</p>

<h2>Mírala desde la acera de enfrente</h2>
<p>Cruza la calle a las cinco de la tarde y mira tu terraza como si no la conocieras. ¿Te sentarías? Los fallos de siempre se arreglan con poco dinero:</p>
<ul>
<li>Mesas sucias de los clientes anteriores. Recógelas lo primero, incluso antes de tomar otra comanda</li>
<li>Sillas que cojean o una sombrilla rota por el borde</li>
<li>Ninguna carta a la vista, y nadie sabe qué sirves ni cuánto cuesta</li>
<li>Cubos de basura, cajas de reparto o un cenicero que nadie ha vaciado</li>
</ul>
<p>Una terraza vacía también echa para atrás. Cuando lleguen los primeros de la tarde, ofréceles una mesa que se vea desde la calle.</p>

<h2>Llenar la terraza en las horas flojas</h2>
<p>El sábado a las dos no necesitas ayuda. Mira cuándo está vacía y ofrece algo que encaje con esa hora:</p>
<h3>Media mañana</h3>
<p>Tostada, zumo y café a un precio. Una mesa al sol es un buen sitio para trabajar o quedar con alguien.</p>
<h3>Entre la comida y la cena</h3>
<p>Una carta corta que la cocina pueda sacar con una sola persona: platos fríos, una tabla de quesos, tarta. Los turistas pasan con hambre a las cinco y encuentran casi todas las cocinas cerradas.</p>
<h3>Antes de cenar</h3>
<p>Un vermut o una copa de vino con una tapa pequeña. Ponle nombre y hora, para que la gente diga “¿vamos al vermut de las siete?”.</p>
<h3>Domingo por la tarde</h3>
<p>Una guitarra y una carta corta pueden hacer más que un descuento. Consulta antes con el ayuntamiento las normas de ruido.</p>
<p>Tienes más ideas en la guía de <a href="/es/blog/promociones-para-restaurantes-sin-descuentos">promociones para restaurantes sin descuentos</a>.</p>

<h2>Sirve fuera más rápido</h2>
<p>La terraza da dinero cuando las mesas rotan. Quien espera diez minutos para pedir y otros diez para pagar ocupa una mesa sin gastar.</p>
<ul>
<li>Pon un camarero solo para la terraza en las horas fuertes, y así nadie estará “viniendo ya” desde dentro</li>
<li>Ten fuera cubiertos, servilletas y cartas para ahorrar viajes</li>
<li>Lleva el datáfono con la cuenta</li>
<li>Ofrece una carta más corta fuera si la cocina queda lejos</li>
</ul>
<p>Deja en la mesa un código QR con la carta para la segunda ronda y conserva algunas de papel para quien las prefiera.</p>

<h2>Ten un plan para el tiempo</h2>
<p>Decide antes de que ocurra qué harás en cada caso:</p>
<ul>
<li><strong>Mucho sol:</strong> sombrillas, agua en la mesa y un aviso a quien reservó en la zona de sol</li>
<li><strong>Viento:</strong> quién cierra las sombrillas y cuándo. Una sombrilla volando puede hacer daño a alguien</li>
<li><strong>Lluvia:</strong> cuántas reservas de fuera puedes pasar dentro. No aceptes más sin avisar</li>
<li><strong>Noches frescas:</strong> una cesta de mantas cuesta poco y puede darte semanas extra en primavera y otoño</li>
</ul>
<p>Ten escrito un mensaje para quien haya reservado fuera: “Parece que esta noche va a llover. ¿Te guardamos una mesa dentro?”. Lo agradecerán.</p>

<h2>Revisa ya la licencia</h2>
<p>El ayuntamiento decide cuántas mesas puedes sacar, dónde, hasta qué hora y cuánto pagas. Las normas cambian de un municipio a otro, y en algunos cada año. Pregunta en enero por la renovación, las estufas, los toldos y la música. Si te enteras en abril, puedes perder las primeras semanas buenas.</p>

<h2>Qué hacer en enero</h2>
<ul>
<li>Pregunta por la licencia y el horario de la terraza</li>
<li>Repara o cambia sillas, sombrillas y luces</li>
<li>Elige una oferta para una hora floja</li>
<li>Busca buenas fotos de la terraza del verano pasado</li>
<li>Añade la terraza a tu web y a Google</li>
</ul>
<p>Y el primer viernes de sol, publica una foto de la mesa al sol con un “Ya estamos fuera”. Si quieres que quien busca una terraza encuentre la tuya, pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Cómo atraigo más gente a la terraza de mi restaurante?', a: 'Enséñala en Google y en tu web con fotos recientes, tenla limpia y visible desde la calle y ofrece algo concreto en las horas en que está vacía.' },
      { q: '¿Conviene aceptar reservas en la terraza?', a: 'Puedes hacerlo si tienes mesas dentro para recolocar a la gente cuando llueva. Si no, guarda una parte para quien llega sin reserva y explica la norma con claridad.' },
      { q: '¿Necesito licencia para poner una terraza?', a: 'Si está en la vía pública, sí. El ayuntamiento fija el número de mesas, el horario y la tasa, así que pregunta en el tuyo a principios de año.' },
    ],
  },
]
