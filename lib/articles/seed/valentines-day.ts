import type { Article } from '../types'

const group = 'valentines-day'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const valentinesDay: Article[] = [
  {
    ...base,
    id: 'seed-valentines-day-en',
    locale: 'en',
    slug: 'fill-restaurant-valentines-day',
    title: 'How to fill your restaurant on Valentine’s Day (and the days around it)',
    metaTitle: 'How to Fill Your Restaurant on Valentine’s Day',
    metaDescription: 'How to fill your restaurant on Valentine’s Day: a simple set menu, two sittings, deposits, and a week-by-week plan so you are booked before February starts.',
    focusKeyword: 'restaurant on Valentine’s Day',
    excerpt: 'Couples choose their table for 14 February earlier than you think. Here’s a simple plan for the menu, the bookings and the promotion, starting now.',
    publishAt: '2027-01-07T09:10:00.000Z',
    updatedAt: '2027-01-07T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> to fill your restaurant on Valentine’s Day, decide on one set menu with one price, open bookings in mid-January, and tell the people who already know you first. Ask for a small deposit, run two sittings, and offer something for the days either side of the 14th.</p>

<h2>Check the calendar first</h2>
<p>In 2027, 14 February is a Sunday. That changes your plan. Many couples will prefer to go out on Saturday night, because they work on Monday. Others will want a long Sunday lunch. So you have three services to sell:</p>
<ul>
<li><strong>Saturday dinner</strong>, for couples who want a late night</li>
<li><strong>Sunday lunch</strong>, for couples with children or an early start on Monday</li>
<li><strong>Sunday dinner</strong>, for those who want the date itself</li>
</ul>
<p>If you normally close on Sunday evening, work out whether opening pays before you promise it.</p>

<h2>Keep the menu short</h2>
<p>A set menu makes a full dining room of tables for two manageable. Your kitchen knows what is coming, you waste less, and guests know what they will spend. Aim for:</p>
<ul>
<li>Two or three choices per course, including one without meat</li>
<li>One dish to share, because it slows the evening down in a good way</li>
<li>A price that says what is included: drinks, bread, coffee, a glass of cava</li>
<li>Dishes your team already cooks well</li>
</ul>
<p>Ask about allergies when people book. You don’t want to find out at the table on your busiest night of the month.</p>

<h2>Plan the tables for your restaurant on Valentine’s Day</h2>
<p>Couples take tables for two, and most dining rooms are built for four. Draw the room on paper with as many twos as you can fit without guests hearing the next table’s conversation.</p>
<p>Two sittings can double your evening, for example at 20:00 and 22:15. Tell guests when they book that the table is theirs until a certain time. They will accept a limit they knew about. They will resent one you mention over dessert.</p>

<h2>Take a deposit</h2>
<p>Some people book two restaurants and choose on the day. A deposit of ten or twenty euros per person, taken off the final bill, stops most of that. Write down until when they can cancel and get it back. We explain the rest in our guide to <a href="/blog/reduce-restaurant-no-shows">reducing restaurant no-shows</a>.</p>

<h2>What to do each week</h2>
<h3>Mid-January</h3>
<p>Fix the menu, the price and the sittings. Take one good photo of the main dish. Put all of it on your website with a booking button, so you have a link to send.</p>
<h3>Last week of January</h3>
<p>Tell your regulars before anyone else. A short message works: “We’ve opened tables for Valentine’s weekend and wanted you to know first.” Only write to people who agreed to hear from you.</p>
<h3>First week of February</h3>
<p>Post the menu on Instagram with the price and the link to book. Add it as a post on your Google listing too, because that is where people look when they search for dinner nearby. Put a small card on every table.</p>
<h3>The last week</h3>
<p>Say how many tables you have left, and be honest about it. “Four tables left for Saturday” helps someone who has been putting it off. If you are full, offer Friday or the following weekend.</p>

<h2>Don’t forget the people who aren’t a couple</h2>
<p>A room full of candles puts off everyone else. If you have a bar or a separate area, invite friends to a Galentine’s dinner on the Friday, or run your normal menu there. Bars and cafés can join in as well: a cocktail for two, or a breakfast box to collect on Sunday morning.</p>

<h2>Turn one night into more visits</h2>
<p>Many of these guests are visiting for the first time. Give them a reason to return:</p>
<ul>
<li>Leave a card with the bill for a glass of wine on their next visit in March</li>
<li>Ask happy tables for a review. This guide shows <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a></li>
<li>Offer <a href="/blog/restaurant-gift-cards">gift cards</a> to people who couldn’t get a table</li>
</ul>

<h2>Your checklist</h2>
<ul>
<li>One menu, one price, everything included written down</li>
<li>Sittings and table plan decided</li>
<li>Deposit and cancellation rule visible before booking</li>
<li>Menu and booking button on your website</li>
<li>Message to regulars sent before the public post</li>
</ul>
<p>If you have no page where people can see the menu and book, we can help before February. Get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'When should a restaurant start promoting Valentine’s Day?', a: 'Have the menu and booking link ready by mid-January, tell your regulars in the last week of January, and promote it publicly from the first week of February.' },
      { q: 'Should I offer a set menu on Valentine’s Day?', a: 'For most restaurants, yes. A short set menu keeps the kitchen under control on a night full of tables for two, cuts waste and tells guests what they will spend.' },
      { q: 'Should I ask for a deposit for Valentine’s Day bookings?', a: 'A small deposit taken off the final bill is reasonable on a night like this, as long as guests see the amount and the cancellation rule before they book.' },
    ],
  },
  {
    ...base,
    id: 'seed-valentines-day-es',
    locale: 'es',
    slug: 'san-valentin-en-tu-restaurante',
    title: 'San Valentín en tu restaurante: cómo llenar el 14 de febrero y los días de alrededor',
    metaTitle: 'San Valentín en tu restaurante: cómo llenar las mesas',
    metaDescription: 'San Valentín en tu restaurante: menú cerrado, dos turnos, señal y un plan semana a semana para tener las mesas reservadas antes de que llegue el 14 de febrero.',
    focusKeyword: 'San Valentín en tu restaurante',
    excerpt: 'Las parejas eligen mesa para el 14 de febrero antes de lo que crees. Aquí tienes un plan sencillo para el menú, las reservas y la promoción, empezando ya.',
    publishAt: '2027-01-07T09:15:00.000Z',
    updatedAt: '2027-01-07T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para llenar San Valentín en tu restaurante, prepara un solo menú a precio cerrado, abre las reservas a mediados de enero y avisa primero a quien ya te conoce. Pide una señal pequeña, organiza dos turnos y ofrece algo también para los días de antes y después.</p>

<h2>Mira primero el calendario</h2>
<p>En 2027, el 14 de febrero cae en domingo, y eso cambia tus planes. Muchas parejas preferirán salir el sábado por la noche porque el lunes trabajan. Otras querrán una comida larga el domingo. Tienes tres servicios que vender:</p>
<ul>
<li><strong>Cena del sábado</strong>, para quien quiere alargar la noche</li>
<li><strong>Comida del domingo</strong>, para parejas con niños o que madrugan el lunes</li>
<li><strong>Cena del domingo</strong>, para quien quiere celebrar el día exacto</li>
</ul>
<p>Si sueles cerrar el domingo por la noche, haz números antes de anunciar que abres.</p>

<h2>Un menú corto</h2>
<p>Con la sala llena de mesas de dos, un menú cerrado te salva el servicio. La cocina sabe lo que viene, tiras menos comida y el cliente sabe lo que va a gastar. Intenta que tenga:</p>
<ul>
<li>Dos o tres opciones por plato, una de ellas sin carne</li>
<li>Un plato para compartir, que alarga la cena para bien</li>
<li>Un precio que diga qué incluye: bebida, pan, café, una copa de cava</li>
<li>Platos que tu equipo ya domina</li>
</ul>
<p>Pregunta por las alergias al hacer la reserva. Mejor saberlo antes que descubrirlo en la mesa la noche más fuerte del mes.</p>

<h2>Cómo organizar las mesas de San Valentín en tu restaurante</h2>
<p>Las parejas ocupan mesas de dos y casi todas las salas están pensadas para cuatro. Dibuja la sala en un papel con todas las mesas de dos que quepan sin que cada pareja oiga la conversación de al lado.</p>
<p>Con dos turnos, por ejemplo a las 20:30 y a las 22:45, puedes dar el doble de cenas. Di al reservar hasta qué hora tienen la mesa. Un límite avisado se entiende. Si lo mencionas con el postre delante, sienta fatal.</p>

<h2>Pide una señal</h2>
<p>Hay quien reserva en dos sitios y decide ese mismo día. Una señal de diez o veinte euros por persona, que luego descuentas de la cuenta, evita casi todos esos casos. Deja por escrito hasta cuándo se puede cancelar y recuperar el dinero. Lo explicamos mejor en la guía para <a href="/es/blog/reducir-los-no-shows-restaurante">reducir los no-shows</a>.</p>

<h2>Qué hacer cada semana</h2>
<h3>Mediados de enero</h3>
<p>Cierra el menú, el precio y los turnos. Haz una buena foto del plato principal. Ponlo todo en tu web con un botón para reservar, y así tendrás un enlace que enviar.</p>
<h3>Última semana de enero</h3>
<p>Avisa a tus clientes de siempre antes que a nadie. Basta un mensaje corto: “Ya hemos abierto las mesas de San Valentín y queríamos que lo supieras antes”. Escribe solo a quien te haya dado permiso.</p>
<h3>Primera semana de febrero</h3>
<p>Publica el menú en Instagram con el precio y el enlace para reservar. Súbelo también como novedad a tu ficha de Google, que es donde mira la gente cuando busca dónde cenar cerca. Pon una tarjeta pequeña en cada mesa.</p>
<h3>Los últimos días</h3>
<p>Di cuántas mesas te quedan, y que sea verdad. “Quedan cuatro mesas para el sábado” anima a quien lo está dejando para luego. Si ya estás completo, ofrece el viernes o el fin de semana siguiente.</p>

<h2>Piensa también en quien no va en pareja</h2>
<p>Una sala llena de velas espanta al resto. Si tienes barra o una zona aparte, monta una cena de amigas el viernes o sirve allí tu carta normal. Los bares y cafeterías también pueden apuntarse, con un cóctel para dos o una caja de desayuno para recoger el domingo por la mañana.</p>

<h2>Que no sea solo una noche</h2>
<p>Muchos de esos clientes vienen por primera vez. Dales un motivo para volver:</p>
<ul>
<li>Deja con la cuenta una tarjeta para una copa de vino en su próxima visita de marzo</li>
<li>Pide una reseña a las mesas contentas. Aquí te contamos <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a></li>
<li>Ofrece <a href="/es/blog/tarjetas-regalo-restaurante">tarjetas regalo</a> a quien se quedó sin mesa</li>
</ul>

<h2>Tu lista</h2>
<ul>
<li>Un menú, un precio y por escrito todo lo que incluye</li>
<li>Turnos y plano de mesas decididos</li>
<li>Señal y condiciones de cancelación visibles antes de reservar</li>
<li>Menú y botón de reserva en tu web</li>
<li>Mensaje a los clientes de siempre antes de publicarlo</li>
</ul>
<p>Si no tienes una página donde ver el menú y reservar, llegamos a tiempo para febrero. Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Cuándo debe empezar un restaurante a promocionar San Valentín?', a: 'Ten el menú y el enlace de reserva listos a mediados de enero, avisa a tus clientes habituales la última semana de enero y anúncialo a todo el mundo desde la primera semana de febrero.' },
      { q: '¿Conviene ofrecer un menú cerrado en San Valentín?', a: 'En la mayoría de restaurantes, sí. Un menú corto mantiene la cocina bajo control en una noche llena de mesas de dos, reduce lo que se tira y deja claro al cliente cuánto va a gastar.' },
      { q: '¿Puedo pedir una señal para las reservas de San Valentín?', a: 'Una señal pequeña que se descuenta de la cuenta es razonable en una noche así, siempre que el cliente vea el importe y las condiciones de cancelación antes de reservar.' },
    ],
  },
]
