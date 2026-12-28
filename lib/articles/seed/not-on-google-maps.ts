import type { Article } from '../types'

const group = 'not-on-google-maps'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const notOnGoogleMaps: Article[] = [
  {
    ...base,
    id: 'seed-not-on-google-maps-en',
    locale: 'en',
    slug: 'restaurant-not-showing-on-google-maps',
    title: 'Restaurant not showing on Google Maps? Here’s how to fix it',
    metaTitle: 'Restaurant Not Showing on Google Maps? How to Fix It',
    metaDescription: 'Restaurant not showing on Google Maps, or showing below places further away? The common causes, how to check each one, and what to fix first.',
    focusKeyword: 'restaurant not showing on Google Maps',
    excerpt: 'Guests search for a place to eat on your street, and you don’t appear. Usually it’s one of a handful of fixable causes. Here’s how to find yours.',
    publishAt: '2026-12-21T12:39:00.000Z',
    updatedAt: '2026-12-28T22:53:00.000Z',
    body: `
<p><strong>Short answer:</strong> a restaurant not showing on Google Maps is usually caused by one of five things: the listing isn’t verified, it’s in the wrong category, there’s a duplicate or a suspended profile, the details don’t match your website, or the listing simply looks less active than the competition. Work through them in that order.</p>
<div class="zv-atable"><table>
<thead><tr><th>What you see</th><th>Likely cause</th><th>What to do</th></tr></thead>
<tbody>
<tr><th>Nothing, even when you search your exact name</th><td>The listing isn’t verified</td><td>Finish verification in Google Business Profile</td></tr>
<tr><th>Nothing, and your dashboard says suspended</th><td>A suspended profile</td><td>Appeal from the dashboard</td></tr>
<tr><th>Two listings for your restaurant</th><td>A duplicate</td><td>Report or merge the extra one</td></tr>
<tr><th>You appear by name, but not for the food you serve</th><td>The wrong primary category</td><td>Choose the most specific one that is true</td></tr>
<tr><th>Different hours or phone on Google and your website</th><td>Details that don’t match</td><td>Make them identical everywhere</td></tr>
<tr><th>You appear, but below others nearby</th><td>A less active listing</td><td>Add recent photos, reply to reviews, keep hours and menu current</td></tr>
</tbody>
</table></div>

<h2>First, check what “not showing” means</h2>
<p>Search your exact business name and town on Google Maps, on your phone, ideally signed out.</p>
<ul>
<li><strong>Nothing appears at all:</strong> the listing doesn’t exist, isn’t verified, or has been suspended. Start with cause 1 or 3.</li>
<li><strong>It appears by name, but not for “restaurant near me”:</strong> the listing exists, but Google ranks others above you. Look at causes 2, 4 and 5.</li>
</ul>

<h2>Restaurant not showing on Google Maps: five common reasons</h2>
<h3>1. The listing isn’t verified</h3>
<p>Sign in to Google Business Profile with the account that manages your listing. If it says verification is pending or required, finish it. An unverified listing may be shown with limited information, or not at all.</p>

<h3>2. The wrong primary category</h3>
<p>Your primary category tells Google what you are. “Restaurant” is vague; “Seafood restaurant”, “Tapas bar” or “Coffee shop” matches what people actually search for. Choose the most specific one that is true, then add a few secondary categories.</p>

<h3>3. A duplicate or suspended profile</h3>
<p>A previous owner, an old address or a guest may have created a second listing. Duplicates split your reviews and confuse Google. Search for variations of your name and report or merge any duplicates. If your profile is suspended, the dashboard will say so, and you can appeal from there.</p>

<h3>4. Your details don’t match</h3>
<p>Google cross-checks your name, address, phone number and hours across your listing, your website and other sites. If your website says one phone number and your listing another, Google trusts both a little less. Make them identical everywhere.</p>

<h3>5. Your listing looks less active than others nearby</h3>
<p>For searches like “dinner near me”, Google mainly weighs <a href="https://support.google.com/business/answer/7091" target="_blank" rel="noopener noreferrer">relevance, distance and prominence</a>, which means how well known a place is. You can’t move your restaurant, but you can improve the rest: recent photos, a steady flow of reviews with replies, current hours, the menu, and a website that loads quickly and confirms the same information.</p>

<h2>What to do this week</h2>
<ul>
<li>Check verification and suspension status in Google Business Profile</li>
<li>Set the most specific true primary category</li>
<li>Search for and remove duplicate listings</li>
<li>Make name, address, phone and hours identical on Google and your website</li>
<li>Add ten recent photos and reply to your latest reviews</li>
<li>Link your listing to a website with your menu as a real page</li>
</ul>
<p>Changes can take days or weeks to show. If you’re starting from scratch, our full guide to <a href="/blog/restaurant-on-google-maps">getting your restaurant on Google Maps</a> walks through the setup, and <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a> covers the part most places neglect.</p>
<p>A fast website that confirms your details is one of the signals you control. Get a <a href="/demo">free demo of your new website within 24 hours</a>: if you don’t like it, you don’t pay.</p>
`,
    faqs: [
      { q: 'Why is my restaurant not showing on Google Maps?', a: 'The most common causes are an unverified listing, the wrong primary category, a duplicate or suspended profile, details that don’t match your website, or a listing that looks less active than nearby competitors.' },
      { q: 'How long does it take for a restaurant to appear on Google Maps?', a: 'After verification, a new listing usually appears within days, but changes in ranking can take several weeks.' },
      { q: 'Does a website help my restaurant rank on Google Maps?', a: 'Yes. A website that confirms the same name, address, phone and hours as your listing, and shows your menu, helps Google trust and understand your business.' },
    ],
  },
  {
    ...base,
    id: 'seed-not-on-google-maps-es',
    locale: 'es',
    slug: 'restaurante-no-aparece-en-google-maps',
    title: '¿Tu restaurante no aparece en Google Maps? Así se arregla',
    metaTitle: '¿Tu restaurante no aparece en Google Maps? Así se arregla',
    metaDescription: '¿Tu restaurante no aparece en Google Maps, o sale por debajo de locales más lejanos? Las causas habituales, cómo comprobar cada una y qué arreglar primero.',
    focusKeyword: 'restaurante no aparece en Google Maps',
    excerpt: 'Alguien busca dónde comer en tu calle y tú no sales. Casi siempre es una de unas pocas causas con solución. Así encuentras la tuya.',
    publishAt: '2026-12-21T12:45:00.000Z',
    updatedAt: '2026-12-28T22:53:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> cuando un restaurante no aparece en Google Maps, casi siempre es por una de cinco cosas: la ficha no está verificada, tiene la categoría equivocada, hay una ficha duplicada o suspendida, los datos no coinciden con tu web, o la ficha parece menos activa que la competencia. Revísalas en ese orden.</p>
<div class="zv-atable"><table>
<thead><tr><th>Qué ves</th><th>Causa probable</th><th>Qué hacer</th></tr></thead>
<tbody>
<tr><th>Nada, ni buscando el nombre exacto</th><td>La ficha no está verificada</td><td>Completa la verificación en Google Business Profile</td></tr>
<tr><th>Nada, y el panel dice que está suspendida</th><td>Una ficha suspendida</td><td>Apela desde el panel</td></tr>
<tr><th>Dos fichas de tu restaurante</th><td>Una ficha duplicada</td><td>Denuncia o fusiona la que sobra</td></tr>
<tr><th>Sales por el nombre, pero no por lo que sirves</th><td>La categoría principal equivocada</td><td>Elige la más específica que sea cierta</td></tr>
<tr><th>Un horario o teléfono distinto en Google y en tu web</th><td>Datos que no coinciden</td><td>Ponlos idénticos en todas partes</td></tr>
<tr><th>Sales, pero por debajo de otros cercanos</th><td>Una ficha menos activa</td><td>Sube fotos recientes, responde a las reseñas y ten al día el horario y la carta</td></tr>
</tbody>
</table></div>

<h2>Primero, comprueba qué significa “no aparecer”</h2>
<p>Busca el nombre exacto de tu negocio y tu localidad en Google Maps, desde el móvil y, mejor, sin iniciar sesión.</p>
<ul>
<li><strong>No sale nada:</strong> la ficha no existe, no está verificada o está suspendida. Empieza por la causa 1 o la 3.</li>
<li><strong>Sale por el nombre, pero no al buscar “restaurante cerca de mí”:</strong> la ficha existe, pero Google pone a otros por delante. Revisa las causas 2, 4 y 5.</li>
</ul>

<h2>Cinco motivos por los que tu restaurante no aparece en Google Maps</h2>
<h3>1. La ficha no está verificada</h3>
<p>Entra en Google Business Profile con la cuenta que gestiona tu ficha. Si indica que la verificación está pendiente o es necesaria, complétala. Una ficha sin verificar puede mostrarse con información limitada, o no mostrarse.</p>

<h3>2. La categoría principal equivocada</h3>
<p>La categoría principal le dice a Google qué eres. “Restaurante” es vago; “Marisquería”, “Bar de tapas” o “Cafetería” encaja con lo que la gente busca de verdad. Elige la más específica que sea cierta y añade algunas secundarias.</p>

<h3>3. Una ficha duplicada o suspendida</h3>
<p>Un dueño anterior, una dirección antigua o un cliente pueden haber creado una segunda ficha. Los duplicados reparten tus reseñas y confunden a Google. Busca variaciones de tu nombre y denuncia o fusiona los duplicados. Si tu ficha está suspendida, el panel lo indica y puedes apelar desde ahí.</p>

<h3>4. Tus datos no coinciden</h3>
<p>Google compara tu nombre, dirección, teléfono y horario entre tu ficha, tu web y otras páginas. Si tu web dice un teléfono y tu ficha otro, Google se fía un poco menos de los dos. Ponlos idénticos en todas partes.</p>

<h3>5. Tu ficha parece menos activa que otras cercanas</h3>
<p>En búsquedas como “cenar cerca de mí”, Google tiene en cuenta sobre todo <a href="https://support.google.com/business/answer/7091?hl=es" target="_blank" rel="noopener noreferrer">la relevancia, la distancia y la prominencia</a>, es decir, lo conocido que es un local. No puedes mover tu restaurante, pero sí mejorar lo demás: fotos recientes, reseñas constantes con respuesta, horario al día, la carta y una web que cargue rápido y confirme los mismos datos.</p>

<h2>Qué hacer esta semana</h2>
<ul>
<li>Revisa la verificación y si hay suspensión en Google Business Profile</li>
<li>Elige la categoría principal más específica que sea cierta</li>
<li>Busca y elimina fichas duplicadas</li>
<li>Pon nombre, dirección, teléfono y horario idénticos en Google y en tu web</li>
<li>Sube diez fotos recientes y responde a tus últimas reseñas</li>
<li>Enlaza la ficha a una web con la carta como página de verdad</li>
</ul>
<p>Los cambios pueden tardar días o semanas en notarse. Si empiezas desde cero, nuestra guía completa para <a href="/es/blog/aparecer-en-google-maps">aparecer en Google Maps</a> explica la configuración, y <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a> cubre la parte que más locales descuidan.</p>
<p>Una web rápida que confirma tus datos es una de las señales que controlas tú. Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>: si no te gusta, no pagas.</p>
`,
    faqs: [
      { q: '¿Por qué mi restaurante no aparece en Google Maps?', a: 'Las causas más habituales son una ficha sin verificar, la categoría principal equivocada, una ficha duplicada o suspendida, datos que no coinciden con tu web, o una ficha que parece menos activa que la competencia cercana.' },
      { q: '¿Cuánto tarda un restaurante en aparecer en Google Maps?', a: 'Tras la verificación, una ficha nueva suele aparecer en pocos días, pero los cambios de posición pueden tardar varias semanas.' },
      { q: '¿Tener web ayuda a mi restaurante en Google Maps?', a: 'Sí. Una web que confirma el mismo nombre, dirección, teléfono y horario que tu ficha, y muestra tu carta, ayuda a que Google confíe en tu negocio y lo entienda.' },
    ],
  },
]
