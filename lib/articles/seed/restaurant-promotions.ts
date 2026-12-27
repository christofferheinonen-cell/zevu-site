import type { Article } from '../types'

const group = 'restaurant-promotions'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const restaurantPromotions: Article[] = [
  {
    ...base,
    id: 'seed-restaurant-promotions-en',
    locale: 'en',
    slug: 'restaurant-promotions-without-discounts',
    title: 'Restaurant promotions that fill tables without giving discounts',
    metaTitle: 'Restaurant Promotions That Work Without Discounts',
    metaDescription: 'Restaurant promotions that fill quiet tables without cutting prices: eight ideas you can start this week, what discounts really cost, and how to test one.',
    focusKeyword: 'restaurant promotions',
    excerpt: 'Twenty percent off sounds harmless until you do the sums. Here are eight promotions that give guests a reason to come and leave your prices alone.',
    publishAt: '2027-01-10T09:10:00.000Z',
    updatedAt: '2027-01-10T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> the best restaurant promotions add something instead of taking money off. Offer a dish people can only get on a certain day, a set price for two, or a small extra that costs you little. Aim it at your quiet hours, keep it easy to explain, and run it for a month before you judge it.</p>

<h2>What a discount really costs you</h2>
<p>Take a table that spends €40. The ingredients cost you €14, which leaves €26 for wages, rent and you.</p>
<p>Now give them 20% off. They pay €32. The ingredients still cost €14, so you keep €18. You gave away €8 out of your €26. To end the night with the same money, you need 44% more tables, with the extra work that brings.</p>
<p>There is a second cost. Guests who came for the discount learn that your normal price is the expensive one, and some will wait for the next offer.</p>

<h2>Eight restaurant promotions to try</h2>
<h3>1. A dish for one day only</h3>
<p>Cocido on Thursday. Paella on Wednesday. Homemade croquetas until they run out. People remember “the croquetas day” far better than “10% off on Wednesdays”.</p>
<h3>2. A fixed price for two</h3>
<p>Two starters to share, two mains and a bottle of wine for one round figure. You choose dishes with a good margin, and they know the bill before they sit down.</p>
<h3>3. A small gift</h3>
<p>A glass of vermouth on arrival or a dessert to share. It feels generous to the guest, and it costs you the price of the ingredients, which may be one or two euros.</p>
<h3>4. Something for the early table</h3>
<p>A short menu between 19:00 and 20:30 suits families and northern European visitors, who like to eat before most locals. You use tables that would sit empty until nine.</p>
<h3>5. A tasting with a supplier</h3>
<p>Ask your wine or beer supplier to present three bottles with three small plates. Many will help with the product or send someone to explain it, because it sells their wine too.</p>
<h3>6. A reason to bring friends</h3>
<p>For a table of six, include a starter for the middle of the table. The person organising the dinner gets to look good, and you fill a big table on a slow night.</p>
<h3>7. A promotion for the neighbours</h3>
<p>Offer coffee with your menú del día to the staff of the shops and offices on your street. They are close, they eat out on weekdays, and they talk to customers all day.</p>
<h3>8. The new menu, before anyone else</h3>
<p>Invite regulars to try the spring dishes a few days early at the normal price. Ask what they think. You get honest opinions, and they get to feel part of the place.</p>

<h2>How to choose yours</h2>
<p>Start with the problem and pick one idea that fits it:</p>
<ul>
<li><strong>Quiet Tuesday and Wednesday nights:</strong> the one-day dish or the tasting</li>
<li><strong>Empty tables before nine:</strong> the early menu</li>
<li><strong>Plenty of guests who spend little:</strong> the fixed price for two</li>
<li><strong>Quiet lunches:</strong> the neighbours</li>
</ul>
<p>Don’t start three at once. Your staff won’t remember the rules, and you won’t know which one worked.</p>

<h2>Tell people in one sentence</h2>
<p>If a waiter needs a minute to explain the promotion, simplify it. Try to fit it in one line with the day, the dish and the price: “Wednesdays, rice for two and a bottle of wine, €38.”</p>
<p>Put that same line everywhere: the board outside, your website, your Google listing, Instagram and the bottom of the bill. If you want to pay to reach new people, read <a href="/blog/how-to-advertise-your-restaurant">how to advertise your restaurant without wasting money</a> first.</p>

<h2>Give it a month and count</h2>
<p>The first week will probably be slow. People need to hear about something a few times. Before you start, write down how many tables you normally serve that day. After four weeks, compare:</p>
<ul>
<li>Number of tables on that day</li>
<li>Average spend per table</li>
<li>How many ordered the promotion</li>
</ul>
<p>If you have more tables and they spend about the same as usual, keep it. If your regular guests simply moved from Friday to Wednesday, you haven’t gained much, and it’s time to try another idea.</p>

<h2>When a discount does make sense</h2>
<p>Sometimes it does. A discount for people who work nearby can build a lunch habit, and a lower price on food you would otherwise throw away saves money. Keep it for a specific group or a specific hour, and give it an end date. A permanent discount is a price cut with a poster.</p>

<p>More ideas for slow nights are in our guide to a <a href="/blog/restaurant-empty-on-weekdays">restaurant that is empty on weekdays</a>. If you need a place to show your offers, get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'What promotions work best for restaurants?', a: 'Promotions with a clear reason to come on a specific day: a dish served only that day, a fixed price for two, or a small extra such as a welcome drink. They are easy to remember and protect your prices.' },
      { q: 'Are discounts bad for a restaurant?', a: 'They cost more than they seem, because the discount comes out of what is left after ingredients. Use them for a specific group or hour, with an end date.' },
      { q: 'How long should I run a restaurant promotion?', a: 'Give it about four weeks. Compare the number of tables and the average spend with the same day before you started.' },
    ],
  },
  {
    ...base,
    id: 'seed-restaurant-promotions-es',
    locale: 'es',
    slug: 'promociones-para-restaurantes-sin-descuentos',
    title: 'Promociones para restaurantes que llenan mesas sin bajar precios',
    metaTitle: 'Promociones para restaurantes sin bajar precios',
    metaDescription: 'Promociones para restaurantes que llenan los días flojos sin bajar precios: ocho ideas para esta semana, lo que cuesta un descuento y cómo probar la tuya.',
    focusKeyword: 'promociones para restaurantes',
    excerpt: 'Un 20 % de descuento parece inofensivo hasta que haces las cuentas. Aquí tienes ocho promociones que dan un motivo para venir sin tocar tus precios.',
    publishAt: '2027-01-10T09:15:00.000Z',
    updatedAt: '2027-01-10T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> las mejores promociones para restaurantes añaden algo en vez de quitar dinero de la cuenta. Ofrece un plato que solo haya un día, un precio cerrado para dos o un detalle que te cueste poco. Ponlo en tus horas flojas, que se explique fácil, y dale un mes antes de juzgarlo.</p>

<h2>Lo que de verdad te cuesta un descuento</h2>
<p>Imagina una mesa que gasta 40 €. Los ingredientes te cuestan 14 €, así que quedan 26 € para sueldos, alquiler y para ti.</p>
<p>Ahora hazle un 20 % de descuento. Paga 32 €. Los ingredientes siguen costando 14 €, y te quedan 18 €. Has regalado 8 € de tus 26 €. Para acabar la noche con el mismo dinero necesitas un 44 % más de mesas, con el trabajo que eso trae.</p>
<p>Hay otro coste. Quien vino por el descuento aprende que tu precio normal es el caro, y algunos esperarán a la próxima oferta.</p>

<h2>Ocho promociones para restaurantes que puedes probar</h2>
<h3>1. Un plato de un solo día</h3>
<p>Cocido los jueves. Paella los miércoles. Croquetas caseras hasta que se acaben. La gente recuerda “el día de las croquetas” mucho mejor que “10 % los miércoles”.</p>
<h3>2. Un precio cerrado para dos</h3>
<p>Dos entrantes para compartir, dos segundos y una botella de vino por un precio redondo. Tú eliges platos con buen margen y ellos saben la cuenta antes de sentarse.</p>
<h3>3. Un detalle</h3>
<p>Un vermut al llegar o un postre para compartir. El cliente lo vive como un regalo y a ti te cuesta los ingredientes, que pueden ser uno o dos euros.</p>
<h3>4. Algo para la mesa temprana</h3>
<p>Un menú corto entre las 19:00 y las 20:30 encaja con familias y con turistas del norte de Europa, que cenan antes que nosotros. Aprovechas mesas que estarían vacías hasta las nueve.</p>
<h3>5. Una cata con un proveedor</h3>
<p>Pide a tu proveedor de vino o cerveza que presente tres botellas con tres platos pequeños. Muchos ayudan con el producto o mandan a alguien a explicarlo, porque también venden su vino.</p>
<h3>6. Un motivo para venir con amigos</h3>
<p>A las mesas de seis, inclúyeles un entrante al centro. Quien organiza la cena queda bien y tú llenas una mesa grande en una noche floja.</p>
<h3>7. Una promoción para el barrio</h3>
<p>Incluye el café en el menú del día para quienes trabajan en las tiendas y oficinas de tu calle. Están cerca, comen fuera entre semana y hablan con clientes todo el día.</p>
<h3>8. La carta nueva, antes que nadie</h3>
<p>Invita a los clientes de siempre a probar los platos de primavera unos días antes, al precio normal, y pídeles su opinión. Tú recibes opiniones sinceras y ellos se sienten parte de la casa.</p>

<h2>Cómo elegir la tuya</h2>
<p>Parte del problema y escoge una idea que encaje:</p>
<ul>
<li><strong>Noches flojas de martes y miércoles:</strong> el plato de un solo día o la cata</li>
<li><strong>Mesas vacías antes de las nueve:</strong> el menú temprano</li>
<li><strong>Mucha gente que gasta poco:</strong> el precio cerrado para dos</li>
<li><strong>Mediodías tranquilos:</strong> la promoción del barrio</li>
</ul>
<p>No empieces tres a la vez. Tu equipo no recordará las condiciones y tú no sabrás cuál ha funcionado.</p>

<h2>Cuéntala en una frase</h2>
<p>Si un camarero necesita un minuto para explicar la promoción, simplifícala. Que quepa en una línea con el día, el plato y el precio: “Los miércoles, arroz para dos y botella de vino, 38 €”.</p>
<p>Pon esa misma línea en todas partes: la pizarra de la calle, tu web, tu ficha de Google, Instagram y al pie de la cuenta. Si quieres pagar para llegar a gente nueva, lee antes nuestra guía de <a href="/es/blog/publicidad-para-restaurantes">publicidad para restaurantes sin tirar el dinero</a>.</p>

<h2>Dale un mes y cuenta</h2>
<p>La primera semana será probablemente floja. La gente necesita oír algo varias veces. Antes de empezar, apunta cuántas mesas sirves ese día normalmente. Al cabo de cuatro semanas, compara:</p>
<ul>
<li>Número de mesas de ese día</li>
<li>Gasto medio por mesa</li>
<li>Cuántas pidieron la promoción</li>
</ul>
<p>Si tienes más mesas y gastan más o menos lo de siempre, sigue. Si tus clientes habituales solo se han cambiado del viernes al miércoles, has ganado poco y toca probar otra idea.</p>

<h2>Cuándo sí tiene sentido un descuento</h2>
<p>A veces lo tiene. Un precio especial para quienes trabajan cerca puede crear la costumbre de comer en tu casa, y vender más barata la comida que ibas a tirar ahorra dinero. Limítalo a un grupo o a una hora concreta y ponle fecha de fin. Un descuento permanente es una bajada de precios con cartel.</p>

<p>Tienes más ideas para las noches tranquilas en la guía para un <a href="/es/blog/restaurante-vacio-entre-semana">restaurante vacío entre semana</a>. Si te falta un sitio donde enseñar tus ofertas, pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Qué promociones funcionan mejor en un restaurante?', a: 'Las que dan un motivo claro para venir un día concreto: un plato que solo hay ese día, un precio cerrado para dos o un detalle como una bebida de bienvenida. Se recuerdan bien y no tocan tus precios.' },
      { q: '¿Son malos los descuentos para un restaurante?', a: 'Cuestan más de lo que parece, porque salen de lo que te queda después de pagar los ingredientes. Úsalos para un grupo o una hora concreta y con fecha de fin.' },
      { q: '¿Cuánto tiempo debe durar una promoción?', a: 'Dale unas cuatro semanas. Compara el número de mesas y el gasto medio con los del mismo día antes de empezar.' },
    ],
  },
]
