import type { Article } from '../types'

const group = 'chatgpt-recommendations'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const chatgptRecommendations: Article[] = [
  {
    ...base,
    id: 'seed-chatgpt-recommendations-en',
    locale: 'en',
    slug: 'restaurant-recommended-by-chatgpt',
    title: 'How to get your restaurant recommended by ChatGPT and other AI assistants',
    metaTitle: 'How to Get Your Restaurant Recommended by ChatGPT',
    metaDescription: 'How to get your restaurant recommended by ChatGPT and other AI assistants: what these tools look at, what you can influence and what to fix first.',
    focusKeyword: 'recommended by ChatGPT',
    excerpt: '“Where should we eat tonight near the old town?” More and more guests ask an AI assistant instead of searching. Nobody can guarantee a mention, but you can make your place much easier to recommend.',
    publishAt: '2026-12-31T09:20:00.000Z',
    updatedAt: '2026-12-31T09:20:00.000Z',
    body: `
<p><strong>Short answer:</strong> nobody can promise that your restaurant will be recommended by ChatGPT or any other AI assistant. These tools build answers from what is published about you: your website, your Google listing, reviews, and mentions in guides and articles. Make that information clear, consistent and easy to quote, and you improve your chances.</p>

<h2>What AI assistants seem to rely on</h2>
<p>The details differ between tools and change often, but the sources are familiar:</p>
<ul>
<li><strong>Your website</strong>, especially clear text about what you serve, where you are and when you’re open</li>
<li><strong>Maps and listings</strong>, such as your Google Business Profile</li>
<li><strong>Reviews</strong> and what guests repeatedly say about you</li>
<li><strong>Mentions elsewhere:</strong> local guides, food blogs, newspapers, “best of” lists</li>
</ul>

<h2>How to become easier to recommend</h2>
<h3>1. Say plainly what you are</h3>
<p>“Family-run seafood restaurant in the old town of Málaga, known for rice dishes, open daily for lunch and dinner” is easy for a human and an AI to understand and repeat. A homepage that only says “Welcome” with a slideshow is not.</p>

<h3>2. Put your menu on a real web page</h3>
<p>A menu as text, not a PDF or a photo, tells search engines and AI tools exactly what you serve: dishes, prices, allergens, vegetarian options.</p>

<h3>3. Keep your details identical everywhere</h3>
<p>Name, address, phone and hours should match on your website, Google, social media and booking platforms. Conflicting information makes any system less confident about you. If you don’t appear on Google Maps at all, start with <a href="/blog/restaurant-not-showing-on-google-maps">this guide</a>.</p>

<h3>4. Earn reviews that describe you</h3>
<p>Reviews that mention specific dishes, the terrace or the service give AI tools something concrete to say. See <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a>.</p>

<h3>5. Get mentioned by others</h3>
<p>A local food blogger, a neighbourhood guide, a hotel’s recommendations page. Being written about by others is one of the strongest signals for both Google and AI.</p>

<h2>What doesn’t work</h2>
<p>Stuffing your website with keywords, fake reviews, or pages written only for machines. They tend to backfire with both search engines and guests.</p>
<h2>To be recommended by ChatGPT: a checklist</h2>
<ul>
<li>A first paragraph on your website that says what you are, where and when</li>
<li>Your menu as text, with prices, allergens and dietary options</li>
<li>Name, address, phone and hours identical everywhere</li>
<li>A complete Google Business Profile with recent photos</li>
<li>A steady flow of reviews that mention specific dishes</li>
<li>Mentions in local guides, blogs or hotel recommendation pages</li>
<li>Spanish and English versions, since visitors ask in their own language</li>
</ul>
<p>A clear, fast website with your menu as text is the foundation for all of this. Get a <a href="/demo">free demo within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'Can I pay to have my restaurant recommended by ChatGPT?', a: 'Not in the way you can buy an ad. AI assistants build answers from information published about you, so the reliable route is clear, consistent information and good reviews.' },
      { q: 'Where does ChatGPT get restaurant recommendations from?', a: 'It varies by tool and changes over time, but commonly from websites, maps listings, reviews and articles or guides that mention restaurants.' },
      { q: 'Does my restaurant website help with AI recommendations?', a: 'Yes. A website that clearly states what you serve, where you are and when you are open, with the menu as text, is easy for AI tools to understand and quote.' },
    ],
  },
  {
    ...base,
    id: 'seed-chatgpt-recommendations-es',
    locale: 'es',
    slug: 'restaurante-aparecer-en-chatgpt',
    title: 'Cómo aparecer en ChatGPT cuando buscan dónde comer',
    metaTitle: 'Cómo aparecer en ChatGPT cuando buscan dónde comer',
    metaDescription: 'Cómo aparecer en ChatGPT y otros asistentes de IA cuando buscan dónde comer: qué miran estas herramientas, qué puedes influir y qué arreglar primero.',
    focusKeyword: 'aparecer en ChatGPT',
    excerpt: '“¿Dónde cenamos esta noche cerca del casco antiguo?” Cada vez más clientes se lo preguntan a un asistente de IA en vez de buscar. Nadie puede garantizar una mención, pero sí puedes ponérselo mucho más fácil.',
    publishAt: '2026-12-31T09:25:00.000Z',
    updatedAt: '2026-12-31T09:25:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> nadie puede prometerte aparecer en ChatGPT ni en otro asistente de IA. Estas herramientas construyen sus respuestas con lo que hay publicado sobre ti: tu web, tu ficha de Google, las reseñas y las menciones en guías y artículos. Si esa información es clara, coherente y fácil de citar, mejoras tus posibilidades.</p>

<h2>En qué parecen basarse los asistentes de IA</h2>
<p>Los detalles cambian entre herramientas y con el tiempo, pero las fuentes son conocidas:</p>
<ul>
<li><strong>Tu web</strong>, sobre todo un texto claro sobre qué sirves, dónde estás y cuándo abres</li>
<li><strong>Mapas y fichas</strong>, como tu Perfil de Empresa en Google</li>
<li><strong>Reseñas</strong> y lo que los clientes repiten sobre ti</li>
<li><strong>Menciones en otros sitios:</strong> guías locales, blogs gastronómicos, prensa, listas de “los mejores”</li>
</ul>

<h2>Cómo ponérselo fácil para recomendarte</h2>
<h3>1. Di con claridad qué eres</h3>
<p>“Marisquería familiar en el casco antiguo de Málaga, conocida por sus arroces, abierta a diario para comidas y cenas” es fácil de entender y repetir para una persona y para una IA. Una portada que solo dice “Bienvenidos” con un carrusel, no.</p>

<h3>2. Pon la carta en una página de verdad</h3>
<p>Una carta en texto, no en PDF ni en foto, les dice a buscadores y herramientas de IA exactamente qué sirves: platos, precios, alérgenos, opciones vegetarianas.</p>

<h3>3. Mantén tus datos idénticos en todas partes</h3>
<p>Nombre, dirección, teléfono y horario deben coincidir en tu web, Google, redes y plataformas de reservas. La información contradictoria hace que cualquier sistema confíe menos en ti. Si no sales en Google Maps, empieza por <a href="/es/blog/restaurante-no-aparece-en-google-maps">esta guía</a>.</p>

<h3>4. Consigue reseñas que te describan</h3>
<p>Las reseñas que mencionan platos concretos, la terraza o el servicio dan a la IA algo concreto que decir. Mira <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a>.</p>

<h3>5. Haz que otros hablen de ti</h3>
<p>Un blog gastronómico local, una guía del barrio, la página de recomendaciones de un hotel. Que otros escriban sobre ti es una de las señales más fuertes, tanto para Google como para la IA.</p>

<h2>Lo que no funciona</h2>
<p>Llenar la web de palabras clave, reseñas falsas o páginas escritas solo para máquinas. Suelen volverse en contra, con los buscadores y con los clientes.</p>
<h2>Para aparecer en ChatGPT: lista rápida</h2>
<ul>
<li>Un primer párrafo en tu web que diga qué eres, dónde estás y cuándo abres</li>
<li>La carta en texto, con precios, alérgenos y opciones para dietas</li>
<li>Nombre, dirección, teléfono y horario idénticos en todas partes</li>
<li>Un Perfil de Empresa en Google completo y con fotos recientes</li>
<li>Reseñas constantes que mencionen platos concretos</li>
<li>Menciones en guías locales, blogs o páginas de recomendaciones de hoteles</li>
<li>Versiones en español e inglés, porque el visitante pregunta en su idioma</li>
</ul>
<p>Una web clara y rápida, con la carta en texto, es la base de todo esto. Pide una <a href="/es/demo">demo gratis en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Se puede pagar para aparecer en ChatGPT?', a: 'No como se compra un anuncio. Los asistentes de IA construyen sus respuestas con la información publicada sobre ti, así que el camino fiable es una información clara y coherente y buenas reseñas.' },
      { q: '¿De dónde saca ChatGPT las recomendaciones de restaurantes?', a: 'Depende de la herramienta y cambia con el tiempo, pero suele basarse en webs, fichas de mapas, reseñas y artículos o guías que mencionan restaurantes.' },
      { q: '¿Ayuda la web de mi restaurante a aparecer en la IA?', a: 'Sí. Una web que dice con claridad qué sirves, dónde estás y cuándo abres, con la carta en texto, es fácil de entender y citar para las herramientas de IA.' },
    ],
  },
]
