import type { Article } from '../types'

const group = 'attract-tourists'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const attractTourists: Article[] = [
  {
    ...base,
    id: 'seed-attract-tourists-en',
    locale: 'en',
    slug: 'attract-tourists-to-your-restaurant',
    title: 'How to attract tourists to your restaurant without becoming a tourist trap',
    metaTitle: 'How to Attract Tourists to Your Restaurant in Spain',
    metaDescription: 'How to attract tourists to your restaurant in Spain: be on the map they use, speak their language, show prices and photos, and keep the trust of locals.',
    focusKeyword: 'attract tourists',
    excerpt: 'Visitors choose where to eat on a phone, in a language that isn’t Spanish, often within a few hundred metres. Here’s how to be the place they pick, while staying a place locals respect.',
    publishAt: '2026-12-21T11:03:00.000Z',
    updatedAt: '2026-12-21T11:06:00.000Z',
    body: `
<p><strong>Short answer:</strong> to attract tourists to your restaurant, be visible on Google Maps where they search, answer their questions in their language before they ask, and show real photos and prices. Avoid the signs that scream “tourist trap”, because today’s visitors read reviews and follow locals’ choices.</p>

<h2>How tourists choose where to eat</h2>
<p>Most visitors decide on the spot, on a phone, within walking distance. They open Google Maps, compare ratings and photos, check whether the menu makes sense to them, and go. Some plan ahead using reviews, blogs, or by asking an AI assistant for “the best tapas near the cathedral”. A few still ask at the hotel.</p>

<h2>Ways to attract tourists to your restaurant</h2>
<h3>1. Win on Google Maps</h3>
<p>This is where most tourists look. A complete listing with the right category, plenty of recent photos, your menu and exact hours matters more for visitors than for locals, because visitors have no habits to fall back on. If you don’t show up, start with <a href="/blog/restaurant-not-showing-on-google-maps">why your restaurant isn’t showing on Google Maps</a>.</p>

<h3>2. Collect reviews in several languages</h3>
<p>A German visitor trusts reviews in German. Ask happy guests of every nationality for a review, with a QR code and a short note in English. Our guide on <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a> explains how, within Google’s rules.</p>

<h3>3. Speak their language properly</h3>
<p>A website and menu in English is the minimum in most of Spain. In some areas, German, French or Dutch is worth adding. Real translations, not a translation widget, and a short line explaining Spanish dishes help a lot.</p>

<h3>4. Show what they want to see</h3>
<ul>
<li>Photos of real dishes, not stock images</li>
<li>Prices on the menu, so nobody fears a surprise</li>
<li>Opening hours, especially if you follow Spanish meal times</li>
<li>Allergens and dietary options, clearly marked</li>
</ul>

<h3>5. Partner with the people they ask</h3>
<p>Small hotels, holiday apartment hosts and tour guides get asked “where should we eat?” every day. A personal visit, a card with a QR code to your menu and a warm welcome for their guests works better than any ad.</p>

<h2>Don’t become a tourist trap</h2>
<p>Laminated photo menus in six languages, someone on the street pulling people in and a “typical Spanish menu” sign often push the best visitors away. Today’s travellers look for places where locals eat. Keep your regulars, your identity and your Spanish name. Tourists will find you through the same signals that locals trust.</p>
<p>A bilingual website with your real menu and photos does a lot of this work for you. Get a <a href="/demo">free demo within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'How do I attract tourists to my restaurant?', a: 'Be visible on Google Maps with photos, menu and hours, collect reviews in several languages, offer your website and menu in English and other relevant languages, show prices, and build relationships with nearby hotels and hosts.' },
      { q: 'Should my restaurant menu be in English?', a: 'In most of Spain, yes. A clear English version of your website and menu, with short explanations of Spanish dishes, helps visitors choose you with confidence.' },
      { q: 'Do tourists use TripAdvisor or Google Maps?', a: 'Both, but many visitors decide on Google Maps because it shows what is nearby and open right now. Keep your Google listing complete and your details consistent everywhere.' },
    ],
  },
  {
    ...base,
    id: 'seed-attract-tourists-es',
    locale: 'es',
    slug: 'atraer-turistas-restaurante',
    title: 'Cómo atraer turistas a tu restaurante sin convertirte en un sitio para guiris',
    metaTitle: 'Cómo atraer turistas a tu restaurante',
    metaDescription: 'Cómo atraer turistas a tu restaurante: estar en el mapa que usan, hablar su idioma, enseñar precios y fotos, y mantener la confianza de la gente de la zona.',
    focusKeyword: 'atraer turistas',
    excerpt: 'El visitante elige dónde comer con el móvil, en un idioma que no es el español y a pocos cientos de metros. Así puedes ser el sitio que elige, sin dejar de ser un sitio que respeta la gente de aquí.',
    publishAt: '2026-12-21T11:09:00.000Z',
    updatedAt: '2026-12-21T11:12:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para atraer turistas a tu restaurante, sé visible en Google Maps, que es donde buscan, responde a sus dudas en su idioma antes de que pregunten y enseña fotos reales y precios. Evita las señales de “trampa para turistas”, porque el visitante de hoy lee reseñas y sigue lo que eligen los locales.</p>

<h2>Cómo elige el turista dónde comer</h2>
<p>La mayoría decide sobre la marcha, con el móvil y a poca distancia. Abre Google Maps, compara notas y fotos, mira si entiende la carta y va. Algunos planifican con reseñas, blogs o preguntando a un asistente de IA por “las mejores tapas cerca de la catedral”. Unos pocos aún preguntan en el hotel.</p>

<h2>Formas de atraer turistas a tu restaurante</h2>
<h3>1. Gana en Google Maps</h3>
<p>Es donde mira la mayoría de turistas. Una ficha completa, con la categoría correcta, muchas fotos recientes, la carta y el horario exacto pesa más con visitantes que con vecinos, porque el visitante no tiene costumbres a las que volver. Si no sales, empieza por <a href="/es/blog/restaurante-no-aparece-en-google-maps">por qué tu restaurante no aparece en Google Maps</a>.</p>

<h3>2. Consigue reseñas en varios idiomas</h3>
<p>Un visitante alemán se fía de reseñas en alemán. Pide reseña a clientes contentos de todas las nacionalidades, con un QR y una nota corta en inglés. En nuestra guía para <a href="/es/blog/mas-resenas-en-google-restaurante">conseguir más reseñas en Google</a> explicamos cómo hacerlo dentro de las normas de Google.</p>

<h3>3. Habla su idioma de verdad</h3>
<p>Web y carta en inglés es el mínimo en casi toda España. En algunas zonas compensa añadir alemán, francés u holandés. Traducciones reales, no un traductor automático, y una línea que explique los platos españoles ayudan mucho.</p>

<h3>4. Enseña lo que quieren ver</h3>
<ul>
<li>Fotos de platos reales, no de banco de imágenes</li>
<li>Precios en la carta, para que nadie tema una sorpresa</li>
<li>El horario, sobre todo si sigues los horarios españoles de comida</li>
<li>Alérgenos y opciones para dietas, bien indicados</li>
</ul>

<h3>5. Alíate con quien les recomienda</h3>
<p>Hoteles pequeños, anfitriones de apartamentos turísticos y guías oyen cada día “¿dónde comemos?”. Una visita en persona, una tarjeta con un QR a tu carta y un buen recibimiento a sus clientes funcionan mejor que cualquier anuncio.</p>

<h2>No te conviertas en un sitio para guiris</h2>
<p>Cartas plastificadas con fotos en seis idiomas, alguien en la puerta captando gente y un cartel de “menú típico español” suelen alejar a los mejores visitantes. El viajero de hoy busca dónde come la gente de aquí. Conserva a tus habituales, tu identidad y tu nombre. El turista te encontrará por las mismas señales en las que confían los vecinos.</p>
<p>Una web en español e inglés con tu carta y tus fotos reales hace buena parte de este trabajo por ti. Pide una <a href="/es/demo">demo gratis en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo atraigo turistas a mi restaurante?', a: 'Siendo visible en Google Maps con fotos, carta y horario, consiguiendo reseñas en varios idiomas, ofreciendo la web y la carta en inglés y otros idiomas relevantes, mostrando precios y creando relación con hoteles y anfitriones cercanos.' },
      { q: '¿La carta de mi restaurante debe estar en inglés?', a: 'En casi toda España, sí. Una versión clara en inglés de tu web y tu carta, con explicaciones breves de los platos españoles, ayuda al visitante a elegirte con confianza.' },
      { q: '¿Los turistas usan TripAdvisor o Google Maps?', a: 'Ambos, pero muchos deciden en Google Maps porque enseña lo que tienen cerca y abierto en ese momento. Mantén tu ficha de Google completa y tus datos iguales en todas partes.' },
    ],
  },
]
