import type { Article } from '../types'

const group = 'restaurant-advertising'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const restaurantAdvertising: Article[] = [
  {
    ...base,
    id: 'seed-restaurant-advertising-en',
    locale: 'en',
    slug: 'how-to-advertise-your-restaurant',
    title: 'How to advertise your restaurant without wasting money',
    metaTitle: 'How to Advertise Your Restaurant Without Wasting Money',
    metaDescription: 'How to advertise your restaurant on a small budget: what to do for free first, which paid ads to try, how much to risk, and how to tell if they worked.',
    focusKeyword: 'advertise your restaurant',
    excerpt: 'Paying to “boost” a post is easy. Knowing whether anybody came to eat because of it is harder. Here’s how to spend a little, learn a lot and stop when it doesn’t work.',
    publishAt: '2027-01-09T09:10:00.000Z',
    updatedAt: '2027-01-09T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> before you advertise your restaurant, use the free places first: your Google listing, reviews and the people who already eat with you. Then test one paid ad, for one offer, to people who live or stay nearby. Set a limit you can afford to lose, and count the bookings it brings. Likes don’t pay suppliers.</p>

<h2>Use the free advertising first</h2>
<p>Paid ads send people to look you up. If what they find is out of date, you have paid to disappoint them. Check these before you spend a euro:</p>
<ul>
<li>Your Google listing has the right hours, a menu and photos from this year. Follow our guide to <a href="/blog/restaurant-on-google-maps">getting your restaurant on Google Maps</a>.</li>
<li>You have some recent reviews, and you have answered them.</li>
<li>Your website opens fast on a phone and has a booking button. Do the <a href="/blog/website-not-bringing-customers-restaurant">five-minute check</a> if you aren’t sure.</li>
</ul>

<h2>Know what a new guest is worth to you</h2>
<p>You need one number, and you can work it out on a napkin. Take what a guest usually spends and subtract what the food and drink cost you. Say that leaves €15.</p>
<p>If you spend €100 on an ad, you need seven new guests to cover it. With tables of two, that is four tables. Now you have something to compare your ad with. If a guest comes back, the sums look better, but don’t count on that at the start.</p>

<h2>Where to advertise your restaurant</h2>
<h3>Instagram and Facebook</h3>
<p>Good for making people nearby want something they weren’t looking for: a new brunch, a rice dish on Sundays, live music on Thursday. You choose the area on a map and how much to spend per day. A short video of the dish being served usually says more than a designed poster.</p>
<h3>Google</h3>
<p>Good for people who are already looking for a place to eat. They search, and you appear. Clicks can cost more, and in a tourist area you compete with many others, so a small budget disappears fast.</p>
<h3>Leaflets, local magazines and radio</h3>
<p>These can work for menú del día near offices or for a neighbourhood with older residents. Ask for a price to test it once, and give the ad its own offer so you can recognise who it brought.</p>
<h3>Influencers</h3>
<p>Look at where their followers live before you give away a dinner. Someone with 3,000 followers in your town can be more use than someone with 100,000 spread around the world. Agree in writing what they will post and when. They must say it is an advert if you pay or invite them in exchange for it.</p>

<h2>Your first ad, step by step</h2>
<ol>
<li><strong>Choose one problem.</strong> For example, empty tables on Wednesday night.</li>
<li><strong>Choose one offer.</strong> “Rice for two and a bottle of wine, €38, Wednesdays.” A specific dish and price beat “come and visit us”.</li>
<li><strong>Choose a small area.</strong> In a city, start with the distance someone would walk or take a short taxi for dinner.</li>
<li><strong>Send people to a page where they can book.</strong> If they land on your Instagram profile, many get lost.</li>
<li><strong>Set an end date and a total.</strong> For example, €70 over seven days. Check that the ad stops by itself.</li>
<li><strong>Ask at the table.</strong> “How did you hear about us?” Write down every answer.</li>
</ol>

<h2>How to tell if it worked</h2>
<p>At the end of the week, count the tables that mentioned the ad or ordered the offer. Compare that with the number you worked out on the napkin. Then decide:</p>
<ul>
<li><strong>It paid for itself:</strong> run it again with the same budget before you raise it.</li>
<li><strong>It got clicks and no bookings:</strong> people were interested and something stopped them. Look at the page and the booking button.</li>
<li><strong>Nobody clicked:</strong> change the photo or the offer, one thing at a time.</li>
</ul>
<p>Two or three small tests will teach you more than one big campaign.</p>

<h2>Four ways restaurants waste money</h2>
<ul>
<li>Pressing the “boost” button on any post because the app suggested it</li>
<li>Showing ads to the whole country</li>
<li>Advertising Saturday night, which already fills itself</li>
<li>Signing a one-year contract with someone who promises to put you first on Google</li>
</ul>

<h2>If you have no money for ads</h2>
<p>Pick one quiet day and give your regulars a reason to bring someone. A message to fifty people who like you can beat an ad shown to five thousand who have never heard of you. There are more ideas in our guide for a <a href="/blog/restaurant-empty-on-weekdays">restaurant that is empty on weekdays</a>.</p>
<p>And if your ads have nowhere good to send people, start there. Get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'How much should a restaurant spend on advertising?', a: 'Start with an amount you can afford to lose, such as €50 to €100 for a one-week test. Work out how many new guests you need to cover it and only raise the budget once it pays for itself.' },
      { q: 'Is it worth boosting Instagram posts for a restaurant?', a: 'Only if the post has a clear offer, is shown to people nearby and leads to a page where they can book. Boosting any popular post mostly buys likes.' },
      { q: 'What is the best free advertising for a restaurant?', a: 'A complete Google listing with recent reviews, and messages to regulars who have agreed to hear from you. Get both right before paying for ads.' },
    ],
  },
  {
    ...base,
    id: 'seed-restaurant-advertising-es',
    locale: 'es',
    slug: 'publicidad-para-restaurantes',
    title: 'Publicidad para restaurantes: cómo anunciarte sin tirar el dinero',
    metaTitle: 'Publicidad para restaurantes sin tirar el dinero',
    metaDescription: 'Publicidad para restaurantes con poco presupuesto: qué hacer gratis primero, qué anuncios probar, cuánto arriesgar y cómo saber si te han traído clientes.',
    focusKeyword: 'publicidad para restaurantes',
    excerpt: 'Pagar por “promocionar” una publicación es fácil. Saber si alguien vino a comer gracias a eso cuesta más. Así puedes gastar poco, aprender mucho y parar a tiempo.',
    publishAt: '2027-01-09T09:15:00.000Z',
    updatedAt: '2027-01-09T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> la mejor publicidad para restaurantes empieza por lo gratis: tu ficha de Google, las reseñas y la gente que ya come en tu casa. Después prueba un solo anuncio de pago, con una sola oferta, para personas que vivan o se alojen cerca. Pon un límite que puedas permitirte perder y cuenta las reservas que trae. Con los “me gusta” no se paga a los proveedores.</p>

<h2>Primero, la publicidad gratis</h2>
<p>Un anuncio hace que la gente te busque. Si lo que encuentra está anticuado, has pagado por decepcionarla. Revisa esto antes de gastar un euro:</p>
<ul>
<li>Tu ficha de Google tiene el horario correcto, la carta y fotos de este año. Sigue nuestra guía para <a href="/es/blog/aparecer-en-google-maps">aparecer en Google Maps</a>.</li>
<li>Tienes reseñas recientes y las has contestado.</li>
<li>Tu web abre rápido en el móvil y tiene botón para reservar. Si no lo sabes, haz la <a href="/es/blog/web-no-te-trae-clientes-restaurante">prueba de cinco minutos</a>.</li>
</ul>

<h2>Cuánto vale para ti un cliente nuevo</h2>
<p>Necesitas un número y cabe en una servilleta. Coge lo que suele gastar una persona y resta lo que te cuestan la comida y la bebida. Pongamos que te quedan 15 €.</p>
<p>Si gastas 100 € en un anuncio, necesitas siete clientes nuevos para cubrirlo. En mesas de dos, son cuatro mesas. Ya tienes con qué comparar. Si el cliente vuelve, las cuentas mejoran, pero al principio no cuentes con ello.</p>

<h2>Dónde hacer publicidad para restaurantes</h2>
<h3>Instagram y Facebook</h3>
<p>Van bien para despertar las ganas de quien está cerca y no te buscaba: un brunch nuevo, el arroz de los domingos, música en directo el jueves. Eliges la zona en un mapa y cuánto gastar al día. Un vídeo corto del plato saliendo a la mesa suele decir más que un cartel diseñado.</p>
<h3>Google</h3>
<p>Va bien para quien ya está buscando dónde comer. Busca y apareces tú. Cada clic puede salir más caro, y en zonas turísticas compites con muchos otros, así que un presupuesto pequeño vuela.</p>
<h3>Folletos, revistas locales y radio</h3>
<p>Pueden funcionar para un menú del día cerca de oficinas o en un barrio con vecinos mayores. Pide precio para probarlo una vez y pon en el anuncio una oferta propia, para reconocer a quien viene por él.</p>
<h3>Influencers</h3>
<p>Mira dónde viven sus seguidores antes de regalar una cena. Alguien con 3.000 seguidores en tu ciudad puede servirte más que alguien con 100.000 repartidos por el mundo. Deja por escrito qué va a publicar y cuándo. Si le pagas o le invitas a cambio, tiene que decir que es publicidad.</p>

<h2>Tu primer anuncio, paso a paso</h2>
<ol>
<li><strong>Elige un problema.</strong> Por ejemplo, las mesas vacías del miércoles por la noche.</li>
<li><strong>Elige una oferta.</strong> “Arroz para dos y botella de vino, 38 €, los miércoles”. Un plato y un precio concretos ganan a “ven a visitarnos”.</li>
<li><strong>Elige una zona pequeña.</strong> En una ciudad, empieza por la distancia que alguien haría andando o en un taxi corto para cenar.</li>
<li><strong>Lleva a la gente a una página donde pueda reservar.</strong> Si acaba en tu perfil de Instagram, muchos se pierden.</li>
<li><strong>Pon fecha de fin y gasto total.</strong> Por ejemplo, 70 € en siete días. Comprueba que el anuncio se para solo.</li>
<li><strong>Pregunta en la mesa.</strong> “¿Cómo nos has conocido?” Apunta todas las respuestas.</li>
</ol>

<h2>Cómo saber si ha funcionado</h2>
<p>Al acabar la semana, cuenta las mesas que mencionaron el anuncio o pidieron la oferta. Compáralo con el número de la servilleta y decide:</p>
<ul>
<li><strong>Se ha pagado solo:</strong> repítelo con el mismo presupuesto antes de subirlo.</li>
<li><strong>Hubo clics y ninguna reserva:</strong> interesaba y algo les frenó. Mira la página y el botón de reservar.</li>
<li><strong>Nadie hizo clic:</strong> cambia la foto o la oferta, una cosa cada vez.</li>
</ul>
<p>Con dos o tres pruebas pequeñas aprenderás más que con una campaña grande.</p>

<h2>Cuatro formas de tirar el dinero</h2>
<ul>
<li>Pulsar “promocionar” en cualquier publicación porque la app te lo sugiere</li>
<li>Enseñar el anuncio a toda España</li>
<li>Anunciar el sábado por la noche, que ya se llena solo</li>
<li>Firmar un contrato de un año con quien te promete ser el primero en Google</li>
</ul>

<h2>Si no tienes dinero para anuncios</h2>
<p>Elige un día flojo y da a tus clientes de siempre un motivo para traer a alguien. Un mensaje a cincuenta personas que te aprecian puede ganar a un anuncio visto por cinco mil que no te conocen. Tienes más ideas en la guía para un <a href="/es/blog/restaurante-vacio-entre-semana">restaurante vacío entre semana</a>.</p>
<p>Y si tus anuncios no tienen un buen sitio al que llevar a la gente, empieza por ahí. Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Cuánto debe gastar un restaurante en publicidad?', a: 'Empieza con una cantidad que puedas permitirte perder, por ejemplo entre 50 y 100 € para una prueba de una semana. Calcula cuántos clientes nuevos necesitas para cubrirla y sube el presupuesto solo cuando se pague sola.' },
      { q: '¿Merece la pena promocionar publicaciones de Instagram?', a: 'Solo si la publicación tiene una oferta clara, se enseña a gente de la zona y lleva a una página donde se puede reservar. Promocionar cualquier publicación compra sobre todo “me gusta”.' },
      { q: '¿Cuál es la mejor publicidad gratis para un restaurante?', a: 'Una ficha de Google completa con reseñas recientes y mensajes a los clientes habituales que te han dado permiso. Ten las dos cosas bien antes de pagar anuncios.' },
    ],
  },
]
