import type { Article } from '../types'

const group = 'food-photos'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const foodPhotos: Article[] = [
  {
    ...base,
    id: 'seed-food-photos-en',
    locale: 'en',
    slug: 'restaurant-food-photos-with-your-phone',
    title: 'How to take food photos with your phone that make people hungry',
    metaTitle: 'Restaurant Food Photos With Your Phone: A Simple Guide',
    metaDescription: 'Take better food photos for your restaurant with the phone you have: where to put the plate, how to use the window, which dishes to shoot and what to avoid.',
    focusKeyword: 'food photos',
    excerpt: 'Your food looks great on the table and grey on the screen. A window, a clean phone and ten minutes before service will fix most of it.',
    publishAt: '2027-01-12T09:10:00.000Z',
    updatedAt: '2027-01-12T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> for good food photos, put the plate next to a window, switch off the lights above it and the flash, wipe the phone’s lens and take the picture while the dish is fresh. Get close. Ten good photos of your best dishes are enough for your website, Google and Instagram.</p>

<h2>Why it’s worth ten minutes</h2>
<p>People who don’t know you decide with their eyes. If you don’t give them a good picture, they will see the one a guest took at eleven at night with the flash on. That photo is probably on your Google listing right now. Go and look.</p>

<h2>Get the light right</h2>
<p>Light matters more than the phone you own.</p>
<ul>
<li><strong>Find your best window.</strong> Go round the restaurant at midday and see which table has soft, bright light. That’s your studio.</li>
<li><strong>Avoid direct sun.</strong> It makes hard shadows and white patches. If the sun comes straight in, hang a thin white cloth or wait an hour.</li>
<li><strong>Turn off the lamps above the table.</strong> Yellow bulbs mixed with daylight turn rice green and fish grey.</li>
<li><strong>Never use the flash.</strong> It makes sauce look like plastic.</li>
<li><strong>Brighten the dark side.</strong> Stand a white menu or a folded napkin opposite the window, just out of the picture.</li>
</ul>

<h2>Set the plate</h2>
<p>Ask the kitchen for a normal portion, served with care. If the photo shows six prawns, six prawns must arrive at the table. Then:</p>
<ul>
<li>Wipe the rim of the plate</li>
<li>Take away the salt, the paper napkins and the phone chargers</li>
<li>Leave one or two things that belong there, such as a glass of wine or a piece of bread</li>
<li>Use a plain table or cloth. A busy pattern fights with the food</li>
</ul>

<h2>Take the photo</h2>
<ol>
<li><strong>Clean the lens</strong> with a soft cloth. In a kitchen it is always greasy.</li>
<li><strong>Choose the angle.</strong> Pizza, paella and plates to share look best from above. Burgers, cakes and anything tall look best from the side. For everything else, use the angle you see when you sit down to eat.</li>
<li><strong>Move closer</strong> instead of zooming with your fingers.</li>
<li><strong>Touch the food on the screen</strong> so the phone focuses there. On most phones you can then slide your finger to make it a little brighter.</li>
<li><strong>Take five or six,</strong> moving a little each time. Choose later.</li>
</ol>
<p>Be quick. Salad wilts, ice cream melts and a fried egg loses its shine in a couple of minutes. Prepare the table first and ask for the dish last.</p>

<h2>Edit a little</h2>
<p>Your phone’s own photo app is enough. Make the picture slightly brighter, straighten it and cut away the edges you don’t need. Stop there. If the tomato starts to glow, you have gone too far, and guests will notice the difference when the plate arrives.</p>

<h2>Which food photos you need</h2>
<p>You don’t need the whole menu. Make a list of ten:</p>
<ul>
<li>Your three best-selling dishes</li>
<li>The dish people come back for</li>
<li>One starter, one dessert and one drink</li>
<li>A table full of plates with hands reaching in</li>
<li>The dining room or terrace with people enjoying themselves</li>
<li>The front of the building, so guests recognise it when they arrive</li>
</ul>
<p>Ask guests before you photograph them, and don’t publish a face without permission. Take special care with children.</p>

<h2>Where to put them</h2>
<ul>
<li><strong>Google:</strong> add the new photos to your listing first. It’s where many new guests see you. Our guide to <a href="/blog/restaurant-on-google-maps">Google Maps for restaurants</a> covers the rest of the listing.</li>
<li><strong>Your website:</strong> put the best one at the top of the first page, and a few beside the dishes on the menu.</li>
<li><strong>Instagram:</strong> post them one at a time, with the name of the dish and the price. More on this in <a href="/blog/restaurant-instagram-bookings">how to turn Instagram followers into bookings</a>.</li>
</ul>
<p>Take new ones when the menu changes. A photo of strawberries in November makes people wonder what else is out of date.</p>

<h2>When to pay a photographer</h2>
<p>Do it when you open, when you change the whole menu or when you renew your website. Prepare a list of dishes beforehand and ask how many finished photos you get, and whether you can use them anywhere for as long as you like. One good morning can give you material for a year. For the dish of the day, your phone is fine.</p>

<h2>Try it tomorrow</h2>
<p>Before lunch service, take your best dish to the best window and follow the five steps. Compare the result with the first photo on your Google listing. If yours is better, replace it.</p>
<p>Want to see your photos on a website that does them justice? Get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'How can I take good food photos with my phone?', a: 'Put the plate near a window without direct sun, turn off the lamps and the flash, clean the lens, move close and touch the food on the screen to focus.' },
      { q: 'How many photos does a restaurant need?', a: 'About ten good ones to start: your best dishes, a full table, the dining room or terrace with people in it, and the front of the building.' },
      { q: 'Should a restaurant hire a food photographer?', a: 'It pays off when you open, change the whole menu or renew your website. For daily specials and Instagram, a phone and a window are enough.' },
    ],
  },
  {
    ...base,
    id: 'seed-food-photos-es',
    locale: 'es',
    slug: 'fotos-de-comida-con-el-movil-restaurante',
    title: 'Fotos de comida con el móvil que dan hambre: guía para tu restaurante',
    metaTitle: 'Fotos de comida con el móvil para tu restaurante',
    metaDescription: 'Cómo hacer fotos de comida con el móvil para tu restaurante: dónde poner el plato, cómo usar la ventana, qué platos elegir y qué errores evitar.',
    focusKeyword: 'fotos de comida',
    excerpt: 'Tus platos se ven de maravilla en la mesa y grises en la pantalla. Una ventana, el móvil limpio y diez minutos antes del servicio lo arreglan casi todo.',
    publishAt: '2027-01-12T09:15:00.000Z',
    updatedAt: '2027-01-12T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para hacer buenas fotos de comida, pon el plato junto a una ventana, apaga las luces de encima y el flash, limpia la lente del móvil y dispara con el plato recién hecho. Acércate. Con diez buenas fotos de tus mejores platos tienes para la web, Google e Instagram.</p>

<h2>Por qué merece diez minutos</h2>
<p>Quien no te conoce decide con los ojos. Si no le das una buena foto, verá la que hizo un cliente a las once de la noche con flash. Seguramente esa foto está ahora mismo en tu ficha de Google. Ve a mirarlo.</p>

<h2>La luz, lo primero</h2>
<p>La luz importa más que el móvil que tengas.</p>
<ul>
<li><strong>Busca tu mejor ventana.</strong> Date una vuelta por el local a mediodía y mira qué mesa tiene una luz clara y suave. Ese es tu estudio.</li>
<li><strong>Evita el sol directo.</strong> Deja sombras duras y manchas blancas. Si entra de lleno, cuelga una tela blanca fina o espera una hora.</li>
<li><strong>Apaga las lámparas de encima.</strong> Las bombillas amarillas mezcladas con luz de día ponen el arroz verde y el pescado gris.</li>
<li><strong>No uses el flash.</strong> Hace que la salsa parezca plástico.</li>
<li><strong>Aclara el lado oscuro.</strong> Pon una carta blanca o una servilleta doblada frente a la ventana, justo fuera de la foto.</li>
</ul>

<h2>Prepara el plato</h2>
<p>Pide a cocina una ración normal, servida con cariño. Si en la foto hay seis gambas, a la mesa tienen que llegar seis gambas. Después:</p>
<ul>
<li>Limpia el borde del plato</li>
<li>Quita el salero, el servilletero y los cargadores</li>
<li>Deja una o dos cosas que tengan sentido, como una copa de vino o un trozo de pan</li>
<li>Usa una mesa o un mantel liso. Un estampado cargado le roba atención a la comida</li>
</ul>

<h2>Haz la foto</h2>
<ol>
<li><strong>Limpia la lente</strong> con un paño suave. En una cocina siempre tiene grasa.</li>
<li><strong>Elige el ángulo.</strong> Pizzas, paellas y platos para compartir quedan mejor desde arriba. Hamburguesas, tartas y todo lo que tenga altura, de lado. Para lo demás, el ángulo que ves cuando te sientas a comer.</li>
<li><strong>Acércate tú</strong> en vez de ampliar con los dedos.</li>
<li><strong>Toca la comida en la pantalla</strong> para que el móvil enfoque ahí. En casi todos puedes deslizar después el dedo para dar un poco más de luz.</li>
<li><strong>Haz cinco o seis,</strong> moviéndote un poco cada vez. Ya elegirás.</li>
</ol>
<p>Date prisa. La ensalada se cae, el helado se derrite y un huevo frito pierde el brillo en un par de minutos. Prepara primero la mesa y pide el plato al final.</p>

<h2>Retoca poco</h2>
<p>Te basta la aplicación de fotos del propio móvil. Sube un poco la luz, endereza la imagen y recorta lo que sobra por los lados. Para ahí. Si el tomate empieza a brillar solo, te has pasado, y el cliente lo notará cuando llegue el plato.</p>

<h2>Qué fotos de comida necesitas</h2>
<p>No hace falta fotografiar toda la carta. Haz una lista de diez:</p>
<ul>
<li>Tus tres platos más vendidos</li>
<li>El plato por el que la gente vuelve</li>
<li>Un entrante, un postre y una bebida</li>
<li>Una mesa llena de platos con manos cogiendo comida</li>
<li>La sala o la terraza con gente disfrutando</li>
<li>La fachada, para que te reconozcan al llegar</li>
</ul>
<p>Pregunta a los clientes antes de hacerles una foto y no publiques una cara sin permiso. Con los niños, ten especial cuidado.</p>

<h2>Dónde ponerlas</h2>
<ul>
<li><strong>Google:</strong> sube primero las fotos nuevas a tu ficha. Es donde te ven muchos clientes nuevos. En la guía para <a href="/es/blog/aparecer-en-google-maps">aparecer en Google Maps</a> tienes el resto.</li>
<li><strong>Tu web:</strong> la mejor, arriba del todo en la portada, y algunas más junto a los platos de la carta.</li>
<li><strong>Instagram:</strong> publícalas de una en una, con el nombre del plato y el precio. Te contamos más en <a href="/es/blog/instagram-de-tu-restaurante-reservas">cómo convertir seguidores de Instagram en reservas</a>.</li>
</ul>
<p>Haz fotos nuevas cuando cambies la carta. Unas fresas en noviembre hacen pensar qué más estará sin actualizar.</p>

<h2>Cuándo pagar a un fotógrafo</h2>
<p>Al abrir, al cambiar toda la carta o al renovar la web. Lleva preparada la lista de platos y pregunta cuántas fotos terminadas te entregan y si puedes usarlas donde quieras y sin límite de tiempo. Una mañana bien aprovechada te da material para un año. Para el plato del día, con tu móvil va bien.</p>

<h2>Pruébalo mañana</h2>
<p>Antes del servicio de mediodía, lleva tu mejor plato a la mejor ventana y sigue los cinco pasos. Compara el resultado con la primera foto de tu ficha de Google. Si la tuya es mejor, cámbiala.</p>
<p>¿Quieres ver tus fotos en una web a su altura? Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Cómo hago buenas fotos de comida con el móvil?', a: 'Pon el plato cerca de una ventana sin sol directo, apaga las lámparas y el flash, limpia la lente, acércate y toca la comida en la pantalla para enfocar.' },
      { q: '¿Cuántas fotos necesita un restaurante?', a: 'Unas diez buenas para empezar: tus mejores platos, una mesa llena, la sala o la terraza con gente y la fachada.' },
      { q: '¿Conviene contratar a un fotógrafo gastronómico?', a: 'Compensa al abrir, al cambiar toda la carta o al renovar la web. Para los platos del día e Instagram, te basta con un móvil y una ventana.' },
    ],
  },
]
