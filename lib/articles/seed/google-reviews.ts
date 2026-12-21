import type { Article } from '../types'

const group = 'google-reviews'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const googleReviews: Article[] = [
  {
    ...base,
    id: 'seed-google-reviews-en',
    locale: 'en',
    slug: 'more-google-reviews-restaurant',
    title: 'How to get more Google reviews for your restaurant',
    metaTitle: 'How to Get More Google Reviews for Your Restaurant',
    metaDescription: 'How to get more Google reviews for your restaurant, bar or café without breaking Google’s rules: when to ask, how to make it easy, and how to reply.',
    focusKeyword: 'more Google reviews',
    excerpt: 'Most happy guests would leave a review. They just aren’t asked at the right moment, or it takes too many taps. Here’s how to fix both, within Google’s rules.',
    publishAt: '2026-12-29T09:20:00.000Z',
    updatedAt: '2026-12-29T09:20:00.000Z',
    body: `
<p><strong>Short answer:</strong> to get more Google reviews, ask every happy guest at the right moment, make it a one-tap link or QR code, and reply to every review you get. Don’t offer anything in exchange and don’t ask only the guests you think will be positive: both break Google’s rules and can get reviews removed.</p>

<h2>Why reviews fill tables</h2>
<p>When someone compares three places on a map, the number of reviews, the rating and how recent they are do much of the deciding. Reviews also help Google decide how prominent your listing is in local searches. A place with a steady flow of recent reviews looks alive, and that matters as much as the score.</p>

<h2>How to get more Google reviews, step by step</h2>
<h3>1. Get your direct review link</h3>
<p>In Google Business Profile, find the option to ask for reviews and copy the short link. It opens the review form directly, so the guest doesn’t have to search for you.</p>

<h3>2. Put it where guests already are</h3>
<ul>
<li>A small QR code on the bill folder or the receipt</li>
<li>A card at the counter of a coffee shop or bar</li>
<li>The confirmation or thank-you message for bookings</li>
<li>Your website’s footer and contact page</li>
</ul>

<h3>3. Ask at the right moment, in person</h3>
<p>The best moment is when a guest says something nice: “That was the best rice we’ve had all week.” A simple “Would you mind saying that on Google? It really helps us” works better than any sign. Train your team to do it naturally, not with a script.</p>

<h3>4. Make it easy in their language</h3>
<p>Many of your guests are visitors. A short line in English and Spanish next to the QR code removes the hesitation.</p>

<h3>5. Reply to every review</h3>
<p>Thank people for good reviews by name and mention something specific. Reply calmly and briefly to bad ones, offer to make it right, and take the conversation private. Future guests read your replies as much as the reviews.</p>

<h2>What not to do</h2>
<ul>
<li><strong>No rewards.</strong> A free drink or discount in exchange for a review is against Google’s policies.</li>
<li><strong>No filtering.</strong> Asking only guests you expect to be positive (sometimes called review gating) is also against the rules.</li>
<li><strong>No fake or bulk reviews.</strong> Google detects them, removes them, and can restrict your listing.</li>
</ul>

<h2>A quick checklist</h2>
<ul>
<li>Direct review link copied from Google Business Profile</li>
<li>QR code on the bill, receipt or counter</li>
<li>Team asks happy guests in person</li>
<li>Review link in booking confirmations and on your website</li>
<li>Every review answered within a few days</li>
</ul>
<p>Reviews work best alongside a listing and website that tell the same story. If your restaurant is <a href="/blog/restaurant-not-showing-on-google-maps">not showing on Google Maps</a> at all, fix that first. And if your website could do more of the work, get a <a href="/demo">free demo within 24 hours</a>: you only pay if you like it.</p>
`,
    faqs: [
      { q: 'How can my restaurant get more Google reviews?', a: 'Ask happy guests in person at the right moment, give them a direct review link or QR code, include the link in booking confirmations, and reply to every review.' },
      { q: 'Can I give a discount in exchange for a Google review?', a: 'No. Offering anything in exchange for reviews is against Google’s policies and can lead to reviews being removed.' },
      { q: 'Should I reply to bad reviews?', a: 'Yes, briefly and calmly. Acknowledge the problem, offer to make it right, and move the conversation to private messages. Future guests judge you on the reply.' },
    ],
  },
  {
    ...base,
    id: 'seed-google-reviews-es',
    locale: 'es',
    slug: 'mas-resenas-en-google-restaurante',
    title: 'Cómo conseguir más reseñas en Google para tu restaurante',
    metaTitle: 'Cómo conseguir más reseñas en Google para tu restaurante',
    metaDescription: 'Cómo conseguir más reseñas en Google para tu restaurante, bar o cafetería sin saltarte las normas: cuándo pedirlas, cómo ponerlo fácil y cómo responder.',
    focusKeyword: 'más reseñas en Google',
    excerpt: 'La mayoría de clientes contentos dejaría una reseña. Solo que nadie se lo pide en el momento justo, o hacen falta demasiados pasos. Así se arreglan las dos cosas, dentro de las normas de Google.',
    publishAt: '2026-12-29T09:25:00.000Z',
    updatedAt: '2026-12-29T09:25:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para conseguir más reseñas en Google, pídeselas a cada cliente contento en el momento adecuado, ponlo fácil con un enlace directo o un QR, y responde a todas. No ofrezcas nada a cambio ni se lo pidas solo a quien crees que hablará bien: las dos cosas incumplen las normas de Google y pueden hacer que eliminen reseñas.</p>

<h2>Por qué las reseñas llenan mesas</h2>
<p>Cuando alguien compara tres sitios en el mapa, el número de reseñas, la nota y lo recientes que son deciden gran parte. Las reseñas también ayudan a Google a decidir lo destacado que aparece tu local en búsquedas cercanas. Un sitio con reseñas recientes y constantes parece vivo, y eso pesa tanto como la nota.</p>

<h2>Cómo conseguir más reseñas en Google, paso a paso</h2>
<h3>1. Consigue tu enlace directo de reseñas</h3>
<p>En Google Business Profile, busca la opción para pedir reseñas y copia el enlace corto. Abre directamente el formulario de reseña, sin que el cliente tenga que buscarte.</p>

<h3>2. Ponlo donde ya está el cliente</h3>
<ul>
<li>Un pequeño QR en la carpeta de la cuenta o en el ticket</li>
<li>Una tarjeta en la barra de una cafetería o un bar</li>
<li>El mensaje de confirmación o de agradecimiento de las reservas</li>
<li>El pie de tu web y la página de contacto</li>
</ul>

<h3>3. Pídelo en persona, en el momento justo</h3>
<p>El mejor momento es cuando el cliente dice algo bueno: “El mejor arroz que hemos comido esta semana”. Un simple “¿Te importaría decirlo en Google? Nos ayuda mucho” funciona mejor que cualquier cartel. Enseña a tu equipo a hacerlo con naturalidad, sin guion.</p>

<h3>4. Ponlo fácil en su idioma</h3>
<p>Muchos de tus clientes están de visita. Una frase corta en español y en inglés junto al QR quita la duda.</p>

<h3>5. Responde a todas las reseñas</h3>
<p>Agradece las buenas por el nombre y menciona algo concreto. Responde con calma y en pocas líneas a las malas, ofrece arreglarlo y lleva la conversación a privado. Los futuros clientes leen tus respuestas tanto como las reseñas.</p>

<h2>Lo que no debes hacer</h2>
<ul>
<li><strong>Nada a cambio.</strong> Una copa o un descuento a cambio de una reseña incumple las políticas de Google.</li>
<li><strong>No filtrar.</strong> Pedir reseñas solo a quien esperas que hable bien también va contra las normas.</li>
<li><strong>Nada de reseñas falsas o compradas.</strong> Google las detecta, las elimina y puede limitar tu ficha.</li>
</ul>

<h2>Lista rápida</h2>
<ul>
<li>Enlace directo de reseñas copiado desde Google Business Profile</li>
<li>QR en la cuenta, el ticket o la barra</li>
<li>El equipo lo pide en persona a los clientes contentos</li>
<li>Enlace en las confirmaciones de reserva y en tu web</li>
<li>Todas las reseñas respondidas en pocos días</li>
</ul>
<p>Las reseñas funcionan mejor junto a una ficha y una web que cuentan lo mismo. Si tu <a href="/es/blog/restaurante-no-aparece-en-google-maps">restaurante no aparece en Google Maps</a>, arregla eso primero. Y si tu web podría hacer más por ti, pide una <a href="/es/demo">demo gratis en 24 horas</a>: solo pagas si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo puede mi restaurante conseguir más reseñas en Google?', a: 'Pidiéndolas en persona a los clientes contentos en el momento justo, dándoles un enlace directo o un QR, incluyendo el enlace en las confirmaciones de reserva y respondiendo a todas las reseñas.' },
      { q: '¿Puedo ofrecer un descuento a cambio de una reseña en Google?', a: 'No. Ofrecer cualquier cosa a cambio de reseñas va contra las políticas de Google y puede hacer que eliminen reseñas.' },
      { q: '¿Debo responder a las malas reseñas?', a: 'Sí, con calma y en pocas líneas. Reconoce el problema, ofrece arreglarlo y lleva la conversación a privado. Los futuros clientes te juzgan por la respuesta.' },
    ],
  },
]
