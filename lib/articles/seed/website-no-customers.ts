import type { Article } from '../types'

const group = 'website-no-customers'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const websiteNoCustomers: Article[] = [
  {
    ...base,
    id: 'seed-website-no-customers-en',
    locale: 'en',
    slug: 'website-not-bringing-customers-restaurant',
    title: 'Why your restaurant website isn’t bringing in customers: a five-minute check',
    metaTitle: 'Restaurant Website Not Bringing Customers? 5-Minute Check',
    metaDescription: 'Is your restaurant website not bringing customers? Pick up your phone and do this five-minute check to find what sends guests away, and what to fix first.',
    focusKeyword: 'website not bringing customers',
    excerpt: 'You paid for a website and the phone doesn’t ring any more than before. Pick up your phone and find out why in five minutes. You don’t need to know anything about computers.',
    publishAt: '2027-01-08T09:10:00.000Z',
    updatedAt: '2027-01-08T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> a restaurant website not bringing customers usually has one of three problems. People can’t find it, they can’t see the menu and opening hours on a phone, or they can’t book without effort. You can check all three yourself in five minutes with the phone in your pocket.</p>

<h2>Do this check now</h2>
<p>Use your phone with the Wi-Fi switched off, because that is how a hungry person on the street sees you. Better still, hand the phone to a friend who has never opened your website and watch without helping.</p>

<h3>Minute 1: can you find yourself?</h3>
<p>Search for the name of your restaurant and your town. Your website should appear near the top, and the Google box with your photos should have a button that opens it. Tap that button. Some restaurants discover that it leads to an old page, a delivery app or nothing at all.</p>

<h3>Minute 2: how long do you wait?</h3>
<p>Count the seconds until you can read something. If you reach four or five, some guests have already gone back to look at the place next door. Heavy photos and videos are the usual reason.</p>

<h3>Minute 3: can you read the menu?</h3>
<p>Find the price of one main course. If you had to download a file, stretch the screen with two fingers or turn the phone sideways, so does everyone else. Check that the dishes and prices are this season’s.</p>

<h3>Minute 4: are you open tonight?</h3>
<p>Look for today’s opening hours and the address. Then compare them with what Google says. If the two disagree, a guest has to guess, and many will choose somewhere that gives a straight answer.</p>

<h3>Minute 5: can you book?</h3>
<p>Try to reserve a table for two this Friday. Count the taps. A phone number that you can’t tap, or a form that nobody answers until Monday, loses people who were ready to come.</p>

<h2>What your result means</h2>
<ul>
<li><strong>You failed minute 1.</strong> Your problem is being found. Start with your Google listing and read <a href="/blog/restaurant-not-showing-on-google-maps">why your restaurant isn’t showing on Google Maps</a>.</li>
<li><strong>You failed minute 2, 3 or 4.</strong> People arrive and leave. Your website needs work before you spend money on advertising.</li>
<li><strong>You failed minute 5.</strong> People want to come and get stuck. This is often the cheapest one to fix. See <a href="/blog/more-online-bookings-restaurant">how to get more online bookings</a>.</li>
<li><strong>You passed everything.</strong> Your website does its job, and you need more people to see it, or a stronger reason for them to choose you.</li>
</ul>

<h2>Website not bringing customers: what to fix first</h2>
<p>Go in this order. The first three cost you little or nothing.</p>
<ol>
<li><strong>Correct the facts.</strong> Hours, address, phone and prices, on your website and on Google.</li>
<li><strong>Make the phone number and the address tappable.</strong> One tap to call, one tap for directions.</li>
<li><strong>Put the booking button at the top.</strong> Nobody should have to look for it.</li>
<li><strong>Turn the menu into a normal page.</strong> Text on the screen, with prices, instead of a file to download.</li>
<li><strong>Change the first photo.</strong> Show your best dish or your dining room full of people. An empty room at eleven in the morning sells nothing.</li>
</ol>
<p>If whoever made your website can do this in an afternoon, ask them. If they no longer answer, or every small change costs you a week of messages, you have found another reason the site is out of date.</p>

<h2>When a repair isn’t worth it</h2>
<p>An old website can cost more to patch than to replace. Think about a new one if two or more of these are true:</p>
<ul>
<li>It looks tiny on a phone, as if it had been made for a computer</li>
<li>You can’t change a price without calling someone</li>
<li>You don’t know who controls it or where the password is</li>
<li>You feel a bit embarrassed when a guest mentions it</li>
</ul>
<p>Before you pay anybody, read these <a href="/blog/hiring-restaurant-web-designer">nine questions to ask a web designer</a>. Prices and what you get for them are in <a href="/blog/restaurant-website-cost">how much a restaurant website costs</a>.</p>

<h2>Be fair to your website</h2>
<p>A website won’t rescue a bad location or cold food, and it can’t bring in people who never see it. Its job is smaller: when someone is deciding where to eat and looks you up, it should make them say yes. Ask new guests how they found you for two weeks and write the answers in a notebook. You will know more than most owners do.</p>

<p>If you did the check and didn’t like what you saw, let us show you the alternative. We build a <a href="/demo">free demo of your new website within 24 hours</a>, with your name and your menu. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'Why is my restaurant website not getting customers?', a: 'Usually because people can’t find it on Google, can’t read the menu and hours easily on a phone, or can’t book in a couple of taps. Test all three on your own phone.' },
      { q: 'How do I know if I need a new restaurant website?', a: 'If it is hard to read on a phone, you can’t update prices yourself or quickly, and nobody knows who controls it, replacing it is often cheaper than repairing it.' },
      { q: 'What should I fix first on my restaurant website?', a: 'Start with the facts: opening hours, address, phone and prices. Then make sure the booking button is visible as soon as the page opens.' },
    ],
  },
  {
    ...base,
    id: 'seed-website-no-customers-es',
    locale: 'es',
    slug: 'web-no-te-trae-clientes-restaurante',
    title: 'Por qué tu web no te trae clientes: compruébalo en cinco minutos',
    metaTitle: '¿Tu web no te trae clientes? Compruébalo en 5 minutos',
    metaDescription: '¿Tienes restaurante y tu web no te trae clientes? Coge el móvil y haz esta prueba de cinco minutos para ver qué espanta a la gente y qué arreglar primero.',
    focusKeyword: 'web no te trae clientes',
    excerpt: 'Pagaste una web y el teléfono suena lo mismo que antes. Coge el móvil y descubre por qué en cinco minutos. No hace falta que entiendas de ordenadores.',
    publishAt: '2027-01-08T09:15:00.000Z',
    updatedAt: '2027-01-08T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> si tu web no te trae clientes, suele ser por una de estas tres cosas: la gente no la encuentra, no puede ver bien la carta y el horario en el móvil, o le cuesta reservar. Puedes comprobar las tres en cinco minutos con el teléfono que llevas en el bolsillo.</p>

<h2>Haz la prueba ahora</h2>
<p>Usa el móvil con el wifi apagado, porque así te ve quien va por la calle con hambre. Mejor todavía: dale el teléfono a un amigo que nunca haya entrado en tu web y mira lo que hace sin ayudarle.</p>

<h3>Minuto 1: ¿te encuentras?</h3>
<p>Busca el nombre de tu restaurante y tu ciudad. Tu web debería salir de las primeras, y la ficha de Google con tus fotos debería tener un botón que la abra. Tócalo. Hay quien descubre así que lleva a una página vieja, a una app de reparto o a ningún sitio.</p>

<h3>Minuto 2: ¿cuánto tarda?</h3>
<p>Cuenta los segundos hasta que puedas leer algo. Si llegas a cuatro o cinco, parte de la gente ya ha vuelto atrás para mirar el sitio de al lado. Casi siempre la culpa es de fotos y vídeos que pesan demasiado.</p>

<h3>Minuto 3: ¿se lee la carta?</h3>
<p>Busca el precio de un segundo. Si has tenido que descargar un archivo, ampliar con dos dedos o girar el móvil, a los demás les pasa lo mismo. Comprueba también que los platos y los precios sean los de esta temporada.</p>

<h3>Minuto 4: ¿abres esta noche?</h3>
<p>Busca el horario de hoy y la dirección. Luego compáralos con lo que dice Google. Si no coinciden, el cliente tiene que adivinar, y muchos se irán a un sitio que se lo deje claro.</p>

<h3>Minuto 5: ¿puedes reservar?</h3>
<p>Intenta reservar una mesa para dos este viernes y cuenta los toques. Un teléfono que no se puede pulsar o un formulario que nadie contesta hasta el lunes te hace perder a gente que ya quería venir.</p>

<h2>Qué significa tu resultado</h2>
<ul>
<li><strong>Has fallado en el minuto 1.</strong> Tu problema es que no te encuentran. Empieza por la ficha de Google y lee <a href="/es/blog/restaurante-no-aparece-en-google-maps">por qué tu restaurante no aparece en Google Maps</a>.</li>
<li><strong>Has fallado en el 2, el 3 o el 4.</strong> La gente entra y se va. Arregla la web antes de gastar en publicidad.</li>
<li><strong>Has fallado en el 5.</strong> Quieren venir y se atascan. Suele ser lo más barato de arreglar. Mira <a href="/es/blog/mas-reservas-online-restaurante">cómo conseguir más reservas online</a>.</li>
<li><strong>Lo has pasado todo.</strong> Tu web cumple. Te falta que la vea más gente, o darles un motivo mejor para elegirte.</li>
</ul>

<h2>Tu web no te trae clientes: qué arreglar primero</h2>
<p>Sigue este orden. Los tres primeros pasos cuestan poco o nada.</p>
<ol>
<li><strong>Corrige los datos.</strong> Horario, dirección, teléfono y precios, en tu web y en Google.</li>
<li><strong>Que el teléfono y la dirección se puedan pulsar.</strong> Un toque para llamar y otro para saber cómo llegar.</li>
<li><strong>Sube el botón de reservar.</strong> Nadie debería tener que buscarlo.</li>
<li><strong>Convierte la carta en una página normal.</strong> Texto en pantalla, con precios, en vez de un archivo para descargar.</li>
<li><strong>Cambia la primera foto.</strong> Enseña tu mejor plato o la sala con gente. Un comedor vacío a las once de la mañana no vende nada.</li>
</ol>
<p>Si quien te hizo la web puede cambiarlo en una tarde, pídeselo. Si ya no contesta, o cada pequeño cambio te cuesta una semana de mensajes, ya sabes por qué la tienes anticuada.</p>

<h2>Cuándo no compensa repararla</h2>
<p>A veces sale más caro parchear una web vieja que hacer otra. Plantéate una nueva si te suenan dos o más de estas cosas:</p>
<ul>
<li>En el móvil se ve diminuta, como si estuviera hecha para un ordenador</li>
<li>No puedes cambiar un precio sin llamar a alguien</li>
<li>No sabes quién la controla ni dónde está la contraseña</li>
<li>Te da un poco de vergüenza cuando un cliente la menciona</li>
</ul>
<p>Antes de pagar a nadie, lee estas <a href="/es/blog/diseno-web-para-restaurantes">nueve preguntas antes de contratar el diseño web</a>. Los precios y lo que incluyen están en <a href="/es/blog/cuanto-cuesta-pagina-web-restaurante">cuánto cuesta una página web para un restaurante</a>.</p>

<h2>Sé justo con tu web</h2>
<p>Una web no arregla una mala ubicación ni un plato frío, y tampoco atrae a quien nunca la ve. Su trabajo es más modesto: cuando alguien está decidiendo dónde comer y te busca, tiene que convencerle. Durante dos semanas, pregunta a los clientes nuevos cómo te han conocido y apúntalo en una libreta. Sabrás más que la mayoría de dueños.</p>

<p>Si has hecho la prueba y no te ha gustado lo que has visto, deja que te enseñemos la alternativa. Te hacemos una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>, con tu nombre y tu carta. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Por qué la web de mi restaurante no trae clientes?', a: 'Normalmente porque la gente no la encuentra en Google, no puede leer bien la carta y el horario en el móvil o no puede reservar en un par de toques. Prueba las tres cosas con tu propio teléfono.' },
      { q: '¿Cómo sé si necesito una web nueva para mi restaurante?', a: 'Si se lee mal en el móvil, no puedes cambiar los precios con facilidad y nadie sabe quién la controla, hacer una nueva suele salir más barato que repararla.' },
      { q: '¿Qué arreglo primero en la web de mi restaurante?', a: 'Empieza por los datos: horario, dirección, teléfono y precios. Después, asegúrate de que el botón de reservar se vea nada más abrir la página.' },
    ],
  },
]
