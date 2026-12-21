import type { Article } from '../types'

const group = 'bad-review'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const badReview: Article[] = [
  {
    ...base,
    id: 'seed-bad-review-en',
    locale: 'en',
    slug: 'reply-to-a-bad-review-restaurant',
    title: 'How to reply to a bad review without losing customers',
    metaTitle: 'How to Reply to a Bad Review at Your Restaurant',
    metaDescription: 'How to reply to a bad review on Google as a restaurant, bar or café: what to say, what never to say, examples, and when to ask Google to remove a review.',
    focusKeyword: 'reply to a bad review',
    excerpt: 'A one-star review stings. But the reply is read by every future guest who sees it, and a good one can win you more trust than the review cost you.',
    publishAt: '2026-12-28T09:10:00.000Z',
    updatedAt: '2026-12-28T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> reply to a bad review within a day or two, briefly and calmly. Thank the guest, acknowledge what went wrong without arguing, say what you are doing about it, and invite them to continue the conversation privately. You are not writing to the reviewer. You are writing to the next hundred people who will read it.</p>

<h2>Why the reply matters more than the review</h2>
<p>Guests expect a few bad reviews. What they look at is how you respond. A calm, specific reply shows a place that cares. A defensive one, or no reply at all, confirms the complaint.</p>

<h2>How to reply to a bad review, step by step</h2>
<ol>
<li><strong>Wait an hour, not a week.</strong> Don’t reply angry, but don’t leave it for days either.</li>
<li><strong>Thank them and use their name.</strong> It sounds odd, but it sets a calm tone.</li>
<li><strong>Acknowledge the specific problem.</strong> “The wait for mains on Saturday was too long” is better than “sorry for any inconvenience”.</li>
<li><strong>Explain briefly, don’t excuse.</strong> One sentence of context is fine. A paragraph of excuses is not.</li>
<li><strong>Say what changes.</strong> “We’ve added a second person on the grill at weekends.”</li>
<li><strong>Take it private.</strong> Give an email or phone number and a name to ask for.</li>
</ol>

<h2>An example reply</h2>
<blockquote>Thank you, Laura, and we’re sorry. Waiting 50 minutes for mains isn’t acceptable, and Saturday was a night we got the timing wrong in the kitchen. We’ve added a second cook for weekend dinners since then. If you’d give us another chance, write to us at hola@… and ask for Marta. We’d like to make it up to you.</blockquote>

<h2>What never to write</h2>
<ul>
<li>Arguments about who is right, or details of what the guest ordered or drank</li>
<li>Sarcasm, even if the review is unfair</li>
<li>Copy-pasted replies that are identical on every review</li>
<li>Offers of a discount in exchange for changing or removing the review</li>
</ul>

<h2>When a review breaks the rules</h2>
<p>If a review is clearly fake, from someone who was never a guest, contains hate speech or personal information, or comes from a competitor, you can report it to Google from your Business Profile. Google decides whether to remove it, and it can take time. Reply calmly anyway in the meantime.</p>

<h2>Bury the bad with the good</h2>
<p>The best protection against one bad review is a steady flow of good ones. See our guide on <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a>, and reply to the positive ones too.</p>
<p>A listing with good reviews needs a website that backs it up. Get a <a href="/demo">free demo of your new website within 24 hours</a>: if you don’t like it, you don’t pay.</p>
`,
    faqs: [
      { q: 'Should a restaurant reply to every bad review?', a: 'Yes. Future guests read the replies, and a calm, specific answer often builds more trust than the review took away.' },
      { q: 'How quickly should I reply to a bad review?', a: 'Within a day or two. Wait long enough to reply calmly, but don’t leave it for a week.' },
      { q: 'Can I get a bad review removed from Google?', a: 'Only if it breaks Google’s policies, for example if it is fake, offensive or from someone who was never a guest. You can report it from your Business Profile, and Google decides.' },
    ],
  },
  {
    ...base,
    id: 'seed-bad-review-es',
    locale: 'es',
    slug: 'responder-a-una-mala-resena',
    title: 'Cómo responder a una mala reseña sin perder clientes',
    metaTitle: 'Cómo responder a una mala reseña de tu restaurante',
    metaDescription: 'Cómo responder a una mala reseña en Google si tienes un restaurante, bar o cafetería: qué decir, qué no decir nunca, un ejemplo y cuándo pedir que la eliminen.',
    focusKeyword: 'responder a una mala reseña',
    excerpt: 'Una reseña de una estrella escuece. Pero la respuesta la lee cada futuro cliente que la ve, y una buena puede darte más confianza de la que te quitó la reseña.',
    publishAt: '2026-12-28T09:15:00.000Z',
    updatedAt: '2026-12-28T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para responder a una mala reseña, hazlo en uno o dos días, en pocas líneas y con calma. Da las gracias, reconoce lo que falló sin discutir, di qué vas a cambiar e invita a seguir la conversación en privado. No le escribes a quien dejó la reseña. Les escribes a las próximas cien personas que la van a leer.</p>

<h2>Por qué importa más la respuesta que la reseña</h2>
<p>El cliente espera alguna mala reseña. En lo que se fija es en cómo respondes. Una respuesta tranquila y concreta muestra un sitio que se preocupa. Una a la defensiva, o ninguna, confirma la queja.</p>

<h2>Cómo responder a una mala reseña, paso a paso</h2>
<ol>
<li><strong>Espera una hora, no una semana.</strong> No respondas enfadado, pero tampoco lo dejes días.</li>
<li><strong>Da las gracias y usa su nombre.</strong> Parece raro, pero marca un tono tranquilo.</li>
<li><strong>Reconoce el problema concreto.</strong> “La espera de los segundos el sábado fue demasiado larga” es mejor que “disculpe las molestias”.</li>
<li><strong>Explica en breve, no te excuses.</strong> Una frase de contexto está bien. Un párrafo de excusas, no.</li>
<li><strong>Di qué cambia.</strong> “Hemos puesto una segunda persona en la plancha los fines de semana.”</li>
<li><strong>Llévalo a privado.</strong> Da un email o un teléfono y un nombre por el que preguntar.</li>
</ol>

<h2>Un ejemplo de respuesta</h2>
<blockquote>Gracias, Laura, y lo sentimos. Esperar 50 minutos los segundos no es aceptable, y el sábado nos falló el ritmo en cocina. Desde entonces tenemos un segundo cocinero en las cenas del fin de semana. Si nos das otra oportunidad, escríbenos a hola@… y pregunta por Marta. Nos gustaría compensarte.</blockquote>

<h2>Lo que nunca debes escribir</h2>
<ul>
<li>Discusiones sobre quién tiene razón, o detalles de lo que pidió o bebió el cliente</li>
<li>Ironía, aunque la reseña sea injusta</li>
<li>Respuestas copiadas e idénticas en todas las reseñas</li>
<li>Ofertas de descuento a cambio de cambiar o borrar la reseña</li>
</ul>

<h2>Cuando una reseña incumple las normas</h2>
<p>Si una reseña es claramente falsa, de alguien que nunca fue cliente, contiene insultos o datos personales, o viene de la competencia, puedes denunciarla a Google desde tu Perfil de Empresa. Google decide si la elimina, y puede tardar. Mientras tanto, responde con calma igualmente.</p>

<h2>Que lo bueno tape lo malo</h2>
<p>La mejor protección contra una mala reseña es un flujo constante de reseñas buenas. Mira nuestra guía sobre <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a>, y responde también a las positivas.</p>
<p>Una ficha con buenas reseñas necesita una web que la respalde. Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>: si no te gusta, no pagas.</p>
`,
    faqs: [
      { q: '¿Debe un restaurante responder a todas las malas reseñas?', a: 'Sí. Los futuros clientes leen las respuestas, y una contestación tranquila y concreta suele dar más confianza de la que quitó la reseña.' },
      { q: '¿Cuánto debo tardar en responder a una mala reseña?', a: 'Uno o dos días. Espera lo suficiente para responder con calma, pero no lo dejes una semana.' },
      { q: '¿Se puede eliminar una mala reseña de Google?', a: 'Solo si incumple las políticas de Google, por ejemplo si es falsa, ofensiva o de alguien que nunca fue cliente. Puedes denunciarla desde tu Perfil de Empresa y Google decide.' },
    ],
  },
]
