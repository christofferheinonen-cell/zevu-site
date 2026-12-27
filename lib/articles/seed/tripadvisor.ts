import type { Article } from '../types'

const group = 'tripadvisor'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const tripadvisor: Article[] = [
  {
    ...base,
    id: 'seed-tripadvisor-en',
    locale: 'en',
    slug: 'is-tripadvisor-worth-it-for-restaurants',
    title: 'Is TripAdvisor still worth it for restaurants?',
    metaTitle: 'Is TripAdvisor Worth It for Restaurants? An Honest Answer',
    metaDescription: 'Is TripAdvisor worth it for restaurants? It depends on who eats with you. What to do for free, when to think about paying, and why Google should come first.',
    focusKeyword: 'worth it for restaurants',
    excerpt: 'You have a TripAdvisor page whether you wanted one or not. Here’s how much of your time it deserves, and how to decide if somebody calls to sell you the paid version.',
    publishAt: '2027-01-14T09:10:00.000Z',
    updatedAt: '2027-01-14T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> TripAdvisor is worth it for restaurants that serve a lot of tourists, and worth an hour of tidying up for everyone else. Claim your free page, correct the details, add good photos and answer reviews. Do the same on Google first. Think about paying only once you can count how many guests the free page brings.</p>

<h2>Find out if your guests use it</h2>
<p>You don’t need anybody’s statistics. Do three things this week:</p>
<ol>
<li><strong>Ask at the table.</strong> “How did you find us?” Write the answer down, with the country if they’re visiting.</li>
<li><strong>Look at the dates.</strong> Open your TripAdvisor page and count the reviews from the last three months. Then do the same on Google.</li>
<li><strong>Search like a visitor.</strong> Type “best restaurants in” and your town. If TripAdvisor appears high up, visitors are seeing it as well.</li>
</ol>
<p>If you hear “TripAdvisor” several times a week, look after your page. If you hear it once a month, set it up well and spend your time elsewhere.</p>

<h2>What to do for free</h2>
<h3>Claim your page</h3>
<p>Any guest can add your restaurant, so you may have a page you’ve never seen. Go to TripAdvisor’s section for owners, find your restaurant and follow the steps to prove it’s yours. If you don’t find it, you can ask to add it.</p>
<h3>Correct the basics</h3>
<p>Check the name, address, phone, opening hours, type of food and website. They should match your Google listing and your own site. A wrong opening hour turns into a one-star review from someone who stood outside a closed door.</p>
<h3>Add your own photos</h3>
<p>Upload ten good ones: your best dishes, the dining room, the terrace. Otherwise the page is made of whatever guests have posted. You can take them yourself with our guide to <a href="/blog/restaurant-food-photos-with-your-phone">food photos with your phone</a>.</p>
<h3>Answer reviews</h3>
<p>Reply to the bad ones calmly and to some of the good ones. You’re writing for the next person who reads it. Don’t accuse the guest of lying in your reply. If you believe a review is false, report it through the site. We explain how to word it in <a href="/blog/reply-to-a-bad-review-restaurant">how to reply to a bad review</a>.</p>

<h2>What you shouldn’t do</h2>
<ul>
<li><strong>Don’t buy reviews</strong> or ask your family to write them. The site can penalise you, and guests can often tell.</li>
<li><strong>Don’t offer a free drink in exchange for a review.</strong> TripAdvisor and Google don’t allow it.</li>
<li><strong>Don’t check it every night.</strong> Choose one day a week, answer everything and close it.</li>
</ul>

<h2>Is the paid version worth it for restaurants?</h2>
<p>TripAdvisor also sells extra features and advertising to restaurants. What they include and cost changes, so ask for the current offer in writing. Before you say yes, put these questions to the person who calls you:</p>
<ul>
<li>What exactly will guests see that they don’t see now?</li>
<li>How will I know how many bookings or calls it brought?</li>
<li>How long is the contract, and does it renew by itself?</li>
<li>How do I cancel?</li>
</ul>
<p>Then do a simple sum. Divide the yearly price by what you keep from an average guest after food and drink. If it costs €600 a year and you keep €15 per guest, you need 40 extra guests to break even. In a busy tourist street that could be easy. In a quiet neighbourhood, think twice.</p>

<h2>Why Google comes first</h2>
<p>Google is where people look for directions, opening hours and a phone number, and residents use it as much as visitors do. If you only have an hour, spend it there: new photos, correct hours, and a reply to your latest reviews. Asking happy guests for a <a href="/blog/more-google-reviews-restaurant">Google review</a> will help you all year, including when the tourists have gone.</p>

<h2>Don’t build your house on someone else’s land</h2>
<p>TripAdvisor, Google and Instagram decide what they show, which competitors appear beside you and what they charge. You can’t change that. On your own website you choose the photos, the menu and the way people book, and nobody puts the restaurant across the road next to your name.</p>
<p>Use those pages as signposts. Make sure each one links to your site, and that a visitor who arrives there can read the menu in their own language. There’s more on this in <a href="/blog/attract-tourists-to-your-restaurant">how to attract tourists to your restaurant</a>.</p>

<h2>Your one-hour plan</h2>
<ul>
<li><strong>15 minutes:</strong> claim the page and correct the details</li>
<li><strong>15 minutes:</strong> upload ten photos</li>
<li><strong>20 minutes:</strong> answer the last five reviews</li>
<li><strong>10 minutes:</strong> check that the link to your website works</li>
</ul>
<p>And if you’d rather that link led somewhere better, get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'Is TripAdvisor free for restaurants?', a: 'A basic page is free, and you can claim it, correct the details, add photos and answer reviews. TripAdvisor also sells extra features and advertising.' },
      { q: 'Is TripAdvisor or Google more important for a restaurant?', a: 'For most restaurants, Google, because both residents and visitors use it for directions, hours and phone numbers. TripAdvisor matters more where many guests are tourists.' },
      { q: 'Can I remove my restaurant from TripAdvisor?', a: 'Generally not while the restaurant is open. It’s more useful to claim the page, keep the details right and reply to reviews.' },
    ],
  },
  {
    ...base,
    id: 'seed-tripadvisor-es',
    locale: 'es',
    slug: 'merece-la-pena-tripadvisor-restaurante',
    title: '¿Merece la pena TripAdvisor para tu restaurante?',
    metaTitle: '¿Merece la pena TripAdvisor para tu restaurante?',
    metaDescription: '¿Merece la pena TripAdvisor para tu restaurante? Depende de quién come en tu casa. Qué hacer gratis, cuándo pensar en pagar y por qué Google va primero.',
    focusKeyword: 'merece la pena TripAdvisor',
    excerpt: 'Tienes página en TripAdvisor, la hayas querido o no. Te contamos cuánto tiempo merece y cómo decidir si te llaman para venderte la versión de pago.',
    publishAt: '2027-01-14T09:15:00.000Z',
    updatedAt: '2027-01-14T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> merece la pena TripAdvisor si das de comer a muchos turistas. Si no, dedícale una hora para dejarlo ordenado. Reclama tu página gratuita, corrige los datos, sube buenas fotos y contesta las opiniones. Haz lo mismo antes en Google. Piensa en pagar solo cuando sepas cuántos clientes te trae la página gratis.</p>

<h2>Averigua si tus clientes lo usan</h2>
<p>No te hacen falta las estadísticas de nadie. Haz tres cosas esta semana:</p>
<ol>
<li><strong>Pregunta en la mesa.</strong> “¿Cómo nos habéis encontrado?” Apunta la respuesta y el país, si están de visita.</li>
<li><strong>Mira las fechas.</strong> Abre tu página de TripAdvisor y cuenta las opiniones de los últimos tres meses. Haz lo mismo en Google.</li>
<li><strong>Busca como un turista.</strong> Escribe “mejores restaurantes en” y tu ciudad. Si TripAdvisor sale arriba, los turistas también lo ven.</li>
</ol>
<p>Si oyes “TripAdvisor” varias veces por semana, cuida tu página. Si lo oyes una vez al mes, déjala bien puesta y dedica el tiempo a otra cosa.</p>

<h2>Qué hacer gratis</h2>
<h3>Reclama tu página</h3>
<p>Cualquier cliente puede añadir tu restaurante, así que quizá tengas una página que nunca has visto. Entra en la sección para propietarios de TripAdvisor, busca tu local y sigue los pasos para demostrar que es tuyo. Si no aparece, puedes pedir que lo añadan.</p>
<h3>Corrige lo básico</h3>
<p>Revisa nombre, dirección, teléfono, horario, tipo de cocina y web. Tienen que coincidir con tu ficha de Google y con tu página. Un horario mal puesto acaba en una opinión de una estrella de alguien que se encontró la puerta cerrada.</p>
<h3>Sube tus propias fotos</h3>
<p>Pon diez buenas: tus mejores platos, la sala, la terraza. Si no, la página se llena con lo que hayan subido los clientes. Puedes hacerlas tú con nuestra guía de <a href="/es/blog/fotos-de-comida-con-el-movil-restaurante">fotos de comida con el móvil</a>.</p>
<h3>Contesta las opiniones</h3>
<p>Responde con calma a las malas y también a algunas de las buenas. Escribes para la próxima persona que las lea. No acuses al cliente de mentir en tu respuesta. Si crees que una opinión es falsa, denúnciala desde la propia página. Te ayudamos con las palabras en <a href="/es/blog/responder-a-una-mala-resena">cómo responder a una mala reseña</a>.</p>

<h2>Qué no hacer</h2>
<ul>
<li><strong>No compres opiniones</strong> ni pidas a tu familia que las escriba. Te pueden penalizar y los clientes suelen notarlo.</li>
<li><strong>No invites a una copa a cambio de una opinión.</strong> TripAdvisor y Google no lo permiten.</li>
<li><strong>No lo mires cada noche.</strong> Elige un día a la semana, contesta todo y ciérralo.</li>
</ul>

<h2>¿Merece la pena TripAdvisor de pago?</h2>
<p>TripAdvisor también vende funciones extra y publicidad a los restaurantes. Lo que incluyen y lo que cuestan va cambiando, así que pide la oferta actual por escrito. Antes de decir que sí, haz estas preguntas a quien te llame:</p>
<ul>
<li>¿Qué verá exactamente el cliente que ahora no ve?</li>
<li>¿Cómo sabré cuántas reservas o llamadas me ha traído?</li>
<li>¿Cuánto dura el contrato? ¿Se renueva solo?</li>
<li>¿Cómo me doy de baja?</li>
</ul>
<p>Luego haz una cuenta sencilla. Divide el precio anual entre lo que te queda de un cliente medio después de comida y bebida. Si cuesta 600 € al año y te quedan 15 € por cliente, necesitas 40 clientes más para no perder dinero. En una calle llena de turistas puede ser fácil. En un barrio tranquilo, piénsatelo dos veces.</p>

<h2>Por qué Google va primero</h2>
<p>En Google se busca cómo llegar, el horario y el teléfono, y lo usan tanto los vecinos como los turistas. Si solo tienes una hora, gástala ahí: fotos nuevas, horario correcto y respuesta a las últimas reseñas. Pedir una <a href="/es/blog/mas-resenas-en-google-restaurante">reseña en Google</a> a los clientes contentos te ayuda todo el año, también cuando se han ido los turistas.</p>

<h2>No construyas tu casa en terreno ajeno</h2>
<p>TripAdvisor, Google e Instagram deciden qué enseñan, qué competidores salen a tu lado y cuánto cobran. Tú no puedes cambiarlo. En tu propia web eliges las fotos, la carta y la forma de reservar, y nadie coloca el restaurante de enfrente junto a tu nombre.</p>
<p>Usa esas páginas como carteles que apuntan a tu puerta. Que todas enlacen con tu web y que quien llegue pueda leer la carta en su idioma. Lo contamos en <a href="/es/blog/atraer-turistas-restaurante">cómo atraer turistas a tu restaurante</a>.</p>

<h2>Tu plan de una hora</h2>
<ul>
<li><strong>15 minutos:</strong> reclama la página y corrige los datos</li>
<li><strong>15 minutos:</strong> sube diez fotos</li>
<li><strong>20 minutos:</strong> contesta las últimas cinco opiniones</li>
<li><strong>10 minutos:</strong> comprueba que el enlace a tu web funciona</li>
</ul>
<p>Y si prefieres que ese enlace lleve a un sitio mejor, pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿TripAdvisor es gratis para los restaurantes?', a: 'La página básica es gratuita y puedes reclamarla, corregir los datos, subir fotos y contestar opiniones. TripAdvisor también vende funciones extra y publicidad.' },
      { q: '¿Qué es más importante para un restaurante, TripAdvisor o Google?', a: 'Para la mayoría, Google, porque vecinos y turistas lo usan para ver cómo llegar, el horario y el teléfono. TripAdvisor pesa más donde muchos clientes son turistas.' },
      { q: '¿Puedo borrar mi restaurante de TripAdvisor?', a: 'En general no, mientras el restaurante siga abierto. Es más útil reclamar la página, mantener los datos al día y contestar las opiniones.' },
    ],
  },
]
