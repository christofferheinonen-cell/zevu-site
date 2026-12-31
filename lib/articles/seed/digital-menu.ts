import type { Article } from '../types'

const group = 'digital-menu'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const digitalMenu: Article[] = [
  {
    ...base,
    id: 'seed-digital-menu-en',
    locale: 'en',
    slug: 'digital-menu-restaurant',
    title: 'Digital menu for restaurants: the complete guide (QR, allergens and cost)',
    metaTitle: 'Digital Menu for Restaurants: QR, Allergens and Cost',
    metaDescription: 'A digital menu for restaurants that opens instantly from a QR code, shows allergens and works in English and Spanish. Options, costs and how to set one up.',
    focusKeyword: 'digital menu for restaurants',
    excerpt: 'PDF, QR app or a page on your own website? Here’s how the options compare, what a good digital menu needs, what it costs, and how to set one up this week.',
    publishAt: '2026-11-04T09:10:00.000Z',
    updatedAt: '2026-12-31T09:45:00.000Z',
    body: `
<p><strong>Short answer:</strong> the best digital menu for restaurants is a fast page on your own website, opened from a QR code on the table and linked from Google and Instagram. It should show prices and the fourteen allergens, come in Spanish and English, and be easy to update the same day. Avoid PDFs, and be careful with QR apps that keep your menu on someone else’s platform.</p>
<p>Ask anyone who looks up restaurants on their phone and they will tell you the same thing: tapping “Menu” and waiting for a PDF to download is one of the most frustrating parts of choosing where to eat. A proper digital menu, built as a page on your website, fixes that and does a lot more besides.</p>

<h2>What’s wrong with a PDF menu</h2>
<p>A PDF is designed for printing, not for phones. That causes problems you might not notice from behind the bar:</p>
<ul>
<li><strong>It’s slow.</strong> PDFs are often heavy files, and on mobile data guests give up before it opens.</li>
<li><strong>It’s awkward to read.</strong> Guests have to pinch and zoom around an A4 page on a small screen.</li>
<li><strong>Google can’t use it well.</strong> Search engines understand a normal web page far better, so your dishes are less likely to help people find you.</li>
<li><strong>It goes out of date.</strong> Changing one price means editing the design file, exporting again and uploading it. So it doesn’t happen, and guests see old prices.</li>
</ul>
<figure><img src="/articles/pdf-vs-web-menu-en.webp" alt="Two phones showing the same menu. On the left, a PDF page shrunk to fit the screen, with text too small to read. On the right, a web page with large dish names, prices, short descriptions and allergens." width="640" height="640" loading="lazy"><figcaption>The same menu as a PDF and as a web page. Concept menu from Taberna Oleaje, an imaginary restaurant.</figcaption></figure>

<h2>Digital menu for restaurants: the three options</h2>
<div class="zv-atable"><table>
<thead><tr><th>What to compare</th><th>PDF</th><th>QR menu app</th><th>Page on your own site</th></tr></thead>
<tbody>
<tr><th>Speed on a phone</th><td>Slow, often a heavy file</td><td>Depends on the app</td><td>Fast</td></tr>
<tr><th>Readable by Google</th><td>Poorly</td><td>Does little for your own site</td><td>Yes</td></tr>
<tr><th>Who owns the address</th><td>You, if it’s on your site</td><td>The platform</td><td>You</td></tr>
<tr><th>Updating</th><td>Edit, export and upload again</td><td>Easy, in the app</td><td>Easy, same day</td></tr>
<tr><th>Cost</th><td>Almost nothing</td><td>Often a free plan, then a monthly fee</td><td>A little work once, or part of a new website</td></tr>
</tbody>
</table></div>
<p>A PDF is quick to set up, and that is its only real advantage. A QR app is an easy start, but your menu lives on the platform’s domain with a generic look, and if you stop paying or the service closes, every QR code on your tables stops working. A page on your own website takes a little more work once. After that it is in your own style, and the QR codes point to an address you control. That is the option we recommend.</p>

<h2>What a good digital menu looks like</h2>
<p>A good digital menu is simply a well-designed page: sections you can jump between, clear dish names, a short description where it helps, and prices that are easy to scan. It loads in a moment, reads comfortably with one hand, and matches the look of your restaurant.</p>
<p>It should also work well for guests with accessibility needs: real text that screen readers can read aloud, and good contrast between text and background.</p>
<p>Most importantly, it stays current. Tonight’s special, a dish that’s sold out, a new price: a web page can reflect all of it the same day, without reprinting anything. An accurate menu builds trust.</p>

<h2>Allergens: clear, not hidden</h2>
<p><a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" target="_blank" rel="noopener noreferrer">Regulation (EU) 1169/2011</a> lists fourteen allergens that must be declared, and in Spain <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293" target="_blank" rel="noopener noreferrer">Royal Decree 126/2015</a> sets out how to give guests this information for the food you serve, not only for packaged products. The fourteen are: cereals containing gluten, crustaceans, eggs, fish, peanuts, soybeans, milk, tree nuts, celery, mustard, sesame, sulphites, lupin and molluscs.</p>
<p>A digital menu is the easiest place to show them. Small, consistent icons next to each dish, with a key that explains them, let guests check before they ask, and save your team from answering the same question during a busy service. Our guide to <a href="/blog/allergen-menu-spain">allergen menu rules in Spain</a> explains what you have to show.</p>

<h2>Two languages, one menu</h2>
<p>If your guests include visitors, your digital menu should have English and Spanish versions, written properly rather than machine-translated. Dish names often work best kept in Spanish with a short English explanation underneath: <em>“Pulpo a la brasa, chargrilled octopus with paprika and potato”</em>. That keeps the character of your food and still helps people order with confidence.</p>

<h2>Where QR codes fit in</h2>
<p>QR codes on tables are useful, as long as they open your digital menu page rather than a PDF. Point the code at a stable address on your own website, so the menu can change without ever reprinting the codes. Keep a few printed menus too: some guests simply prefer paper, and that’s part of good hospitality.</p>

<h2>How it helps you get found</h2>
<p>When your menu is a real page, the names of your dishes become part of your website. Someone searching for “paella in the old town” or “vegan brunch” is more likely to find a restaurant whose menu actually mentions those things in text Google can read.</p>
<p>Link to the menu page from your <a href="/blog/restaurant-on-google-maps">Google Business Profile</a> too, so guests who find you on the map see the same, up-to-date menu.</p>

<h2>What a digital menu costs</h2>
<p>A menu page on a website you already have costs little beyond the time to write it out. QR menu platforms usually offer a free plan with limits and a monthly fee for more features. If you need a new website anyway, a proper digital menu is normally part of it: it is included in all our packages, from La Tapa (990 € + IVA), with allergens and both languages.</p>
<p>Printing QR codes is cheap. The real cost is reprinting them if they point to an address you don’t control, so use your own.</p>

<h2>Can you make a digital menu for free?</h2>
<p>Yes. There are two common ways: upload a PDF to the website you already have, or use the free plan of a QR menu app. If your menu is short and rarely changes, that can be enough to start with.</p>
<p>Before you print any QR codes, check three things: the limits of the free plan, whether it shows ads or the app’s branding, and what happens to your codes if you stop using it. If you already have a website, a menu page on it is usually the better option: it only costs the time to write it, and the address is yours.</p>

<h2>Common mistakes</h2>
<ul>
<li>A QR code that opens a PDF, or a menu that needs an app download</li>
<li>Prices missing, so guests assume the worst</li>
<li>Allergens only on the printed menu, not the digital one</li>
<li>A machine translation with dish names that make visitors laugh</li>
<li>Specials and sold-out dishes never updated</li>
<li>No printed alternative for guests who prefer paper</li>
</ul>

<h2>Getting started with your digital menu</h2>
<p>You don’t need special software to begin. Most of the work is writing the menu out clearly once.</p>
<ol>
<li>Write your menu out as plain text, section by section.</li>
<li>Add short descriptions only where a dish name isn’t self-explanatory.</li>
<li>Mark the fourteen allergens for every dish.</li>
<li>Prepare the English version (or Spanish, if you started in English).</li>
<li>Publish it as a page on your website and link it everywhere: Google, Instagram and QR codes.</li>
</ol>
<p>Every <a href="/restaurants">restaurant website</a> we build includes a digital menu with allergens and both languages built in. <a href="/demo">Get a free demo within 24 hours</a> and see how yours would look.</p>
`,
    faqs: [
      { q: 'Is a QR code menu the same as a digital menu?', a: 'Not necessarily. A QR code is just a link. It only gives guests a good experience if it opens a proper menu page that loads quickly and reads well on a phone, rather than a PDF.' },
      { q: 'Do I have to show allergens on my menu in Spain?', a: 'Allergen information for the fourteen allergens in EU rules must be available to guests for the food you serve. A menu with clear allergen icons is the simplest way to do it, but check the exact presentation rules with your local authority.' },
      { q: 'Should dish names be translated?', a: 'Often it works best to keep the Spanish name and add a short explanation in English underneath. That preserves the character of the dish and still helps visitors order with confidence.' },
      { q: 'How often should a digital menu be updated?', a: 'Whenever something changes. Unlike a printed or PDF menu, a web page can show new prices, specials and sold-out dishes the same day.' },
      { q: 'How much does a digital menu for a restaurant cost?', a: 'A menu page on your existing website costs little beyond the time to write it. QR menu platforms usually have a free plan with limits and a monthly fee for more. With a new website, a digital menu is normally included.' },
      { q: 'Is a free QR menu app good enough?', a: 'It can be to start, but your menu lives on their domain, the design is generic, and your QR codes stop working if you leave. A menu page on your own website avoids all three.' },
    ],
  },
  {
    ...base,
    id: 'seed-digital-menu-es',
    locale: 'es',
    slug: 'carta-digital-restaurante',
    title: 'Carta digital para restaurante: guía completa (QR, alérgenos y precio)',
    metaTitle: 'Carta digital para restaurante: QR, alérgenos y precio',
    metaDescription: 'Carta digital para restaurante que se abre al instante desde un QR, muestra los alérgenos y funciona en español e inglés. Opciones, precio y cómo hacerla.',
    focusKeyword: 'carta digital para restaurante',
    excerpt: '¿PDF, app de QR o una página en tu propia web? Así se comparan las opciones, qué necesita una buena carta digital, cuánto cuesta y cómo tenerla lista esta semana.',
    publishAt: '2026-11-04T09:15:00.000Z',
    updatedAt: '2026-12-31T09:45:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> la mejor carta digital para restaurante es una página rápida en tu propia web, que se abre desde un QR en la mesa y se enlaza desde Google e Instagram. Debe mostrar precios y los catorce alérgenos, estar en español y en inglés y poder actualizarse el mismo día. Evita los PDF y ten cuidado con las apps de QR que guardan tu carta en una plataforma ajena.</p>
<p>Pregunta a cualquiera que busque restaurantes con el móvil y te dirá lo mismo: pulsar “Carta” y esperar a que se descargue un PDF es de lo más frustrante a la hora de elegir dónde comer. Una buena carta digital, hecha como una página de tu web, lo soluciona y aporta mucho más.</p>

<h2>Qué falla en una carta en PDF</h2>
<p>Un PDF está pensado para imprimir, no para el móvil. Eso provoca problemas que quizá no ves desde detrás de la barra:</p>
<ul>
<li><strong>Es lento.</strong> Los PDF suelen pesar mucho y, con datos móviles, el cliente se cansa antes de que se abra.</li>
<li><strong>Cuesta leerlo.</strong> Hay que ampliar y moverse por una hoja A4 en una pantalla pequeña.</li>
<li><strong>Google lo aprovecha mal.</strong> Los buscadores entienden mucho mejor una página normal, así que tus platos ayudan menos a que te encuentren.</li>
<li><strong>Se queda desfasado.</strong> Cambiar un precio implica editar el diseño, exportar y volver a subirlo. Así que no se hace, y el cliente ve precios antiguos.</li>
</ul>
<figure><img src="/articles/pdf-vs-web-menu-es.webp" alt="Dos móviles con la misma carta. A la izquierda, un PDF reducido al ancho de la pantalla, con un texto demasiado pequeño para leerlo. A la derecha, una página web con los platos, los precios, una descripción breve y los alérgenos en letra grande." width="640" height="640" loading="lazy"><figcaption>La misma carta en PDF y como página web. Carta de concepto de Taberna Oleaje, un restaurante imaginario.</figcaption></figure>

<h2>Carta digital para restaurante: las tres opciones</h2>
<div class="zv-atable"><table>
<thead><tr><th>Qué comparar</th><th>PDF</th><th>App de carta QR</th><th>Página en tu web</th></tr></thead>
<tbody>
<tr><th>Velocidad en el móvil</th><td>Lento, suele pesar mucho</td><td>Depende de la app</td><td>Rápida</td></tr>
<tr><th>Google la lee</th><td>Mal</td><td>Ayuda poco a tu web</td><td>Sí</td></tr>
<tr><th>De quién es la dirección</th><td>Tuya, si está en tu web</td><td>De la plataforma</td><td>Tuya</td></tr>
<tr><th>Actualizarla</th><td>Editar, exportar y volver a subir</td><td>Fácil, en la app</td><td>Fácil, el mismo día</td></tr>
<tr><th>Coste</th><td>Casi nada</td><td>Suele haber plan gratuito y luego cuota mensual</td><td>Un poco de trabajo una vez, o incluida en una web nueva</td></tr>
</tbody>
</table></div>
<p>Un PDF se monta rápido, y esa es su única ventaja real. Una app de QR es fácil para empezar, pero tu carta vive en el dominio de la plataforma, con un diseño genérico, y si dejas de pagar o el servicio cierra, todos los QR de tus mesas dejan de funcionar. Una página en tu propia web da un poco más de trabajo una vez. Después tiene tu estilo y los QR apuntan a una dirección que controlas tú. Es la opción que recomendamos.</p>

<h2>Cómo es una buena carta digital</h2>
<p>Una buena carta digital es, sencillamente, una página bien diseñada: secciones entre las que saltar, nombres de platos claros, una breve descripción cuando hace falta y precios fáciles de leer. Carga en un momento, se lee cómodamente con una mano y tiene el mismo estilo que tu restaurante.</p>
<p>También debería ser accesible: texto real que los lectores de pantalla puedan leer en voz alta y buen contraste entre el texto y el fondo.</p>
<p>Y, sobre todo, se mantiene al día. El plato del día, algo agotado, un precio nuevo: una página web puede reflejarlo el mismo día, sin reimprimir nada. Una carta al día genera confianza.</p>

<h2>Alérgenos: a la vista, no escondidos</h2>
<p>El <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj/spa" target="_blank" rel="noopener noreferrer">Reglamento (UE) 1169/2011</a> recoge catorce alérgenos que hay que declarar y, en España, el <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293" target="_blank" rel="noopener noreferrer">Real Decreto 126/2015</a> regula cómo dar esta información al cliente también en la comida que sirves, no solo en los productos envasados. Son estos catorce: cereales con gluten, crustáceos, huevos, pescado, cacahuetes, soja, leche, frutos de cáscara, apio, mostaza, sésamo, sulfitos, altramuces y moluscos.</p>
<p>La carta digital es el sitio más sencillo para mostrarlos. Unos iconos pequeños y coherentes junto a cada plato, con una leyenda que los explique, permiten al cliente comprobarlo antes de preguntar y evitan que el equipo responda lo mismo en pleno servicio. En nuestra guía sobre la <a href="/es/blog/carta-de-alergenos-restaurante">carta de alérgenos</a> explicamos qué tienes que mostrar.</p>

<h2>Dos idiomas, una carta</h2>
<p>Si entre tus clientes hay visitantes, tu carta digital debería tener versión en español y en inglés, bien escrita y no traducida automáticamente. Los nombres de los platos suelen funcionar mejor en español, con una breve explicación en inglés debajo: <em>“Pulpo a la brasa, chargrilled octopus with paprika and potato”</em>. Así se mantiene el carácter de tu cocina y el cliente pide con seguridad.</p>

<h2>Qué papel tienen los códigos QR</h2>
<p>Los códigos QR en las mesas son útiles, siempre que abran tu carta digital y no un PDF. Haz que el código apunte a una dirección fija de tu propia web, para que la carta pueda cambiar sin volver a imprimir los códigos. Ten también algunas cartas en papel: hay clientes que lo prefieren, y eso también es hospitalidad.</p>

<h2>Cómo te ayuda a que te encuentren</h2>
<p>Cuando tu carta es una página de verdad, los nombres de tus platos pasan a formar parte de tu web. Quien busca “paella en el casco antiguo” o “brunch vegano” tiene más opciones de encontrar un restaurante cuya carta menciona esas cosas en un texto que Google puede leer.</p>
<p>Enlaza también la carta desde tu <a href="/es/blog/aparecer-en-google-maps">ficha de Google</a>, para que quien te encuentre en el mapa vea la misma carta, siempre actualizada.</p>

<h2>Cuánto cuesta una carta digital</h2>
<p>Una página de carta en una web que ya tienes cuesta poco más que el tiempo de escribirla. Las plataformas de carta QR suelen tener un plan gratuito con límites y una cuota mensual para más funciones. Si de todas formas necesitas una web nueva, una buena carta digital normalmente va incluida: en nuestros paquetes está incluida siempre, desde La Tapa (990 € + IVA), con alérgenos y los dos idiomas.</p>
<p>Imprimir los QR es barato. Lo caro es reimprimirlos si apuntan a una dirección que no controlas, así que usa la tuya.</p>

<h2>¿Se puede hacer una carta digital gratis?</h2>
<p>Sí. Hay dos formas habituales: subir un PDF a la web que ya tienes o usar el plan gratuito de una app de carta QR. Si tienes una carta corta que cambia poco, puede ser suficiente para empezar.</p>
<p>Antes de imprimir los QR, comprueba tres cosas: qué límites tiene el plan gratuito, si muestra publicidad o la marca de la app y qué pasa con tus QR si dejas de usarla. Si ya tienes web, crear una página para la carta suele ser mejor opción: solo cuesta el tiempo de escribirla y la dirección es tuya.</p>

<h2>Errores habituales</h2>
<ul>
<li>Un QR que abre un PDF, o una carta que obliga a descargar una app</li>
<li>Sin precios, así que el cliente se imagina lo peor</li>
<li>Alérgenos solo en la carta impresa, no en la digital</li>
<li>Una traducción automática con nombres de platos que hacen reír al visitante</li>
<li>Sugerencias y platos agotados que nunca se actualizan</li>
<li>Ninguna alternativa en papel para quien la prefiere</li>
</ul>

<h2>Por dónde empezar con tu carta digital</h2>
<p>No hace falta ningún programa especial para empezar. La mayor parte del trabajo es escribir bien la carta una vez.</p>
<ol>
<li>Escribe tu carta como texto, sección por sección.</li>
<li>Añade descripciones breves solo cuando el nombre del plato no lo explique.</li>
<li>Marca los catorce alérgenos en cada plato.</li>
<li>Prepara la versión en inglés.</li>
<li>Publícala como página en tu web y enlázala en todas partes: Google, Instagram y los códigos QR.</li>
</ol>
<p>Todas las <a href="/es/restaurantes">webs para restaurantes</a> que hacemos incluyen una carta digital con alérgenos y los dos idiomas. <a href="/es/demo">Pide una demo gratis en 24 horas</a> y mira cómo quedaría la tuya.</p>
`,
    faqs: [
      { q: '¿Una carta con código QR es lo mismo que una carta digital?', a: 'No necesariamente. El QR es solo un enlace. Solo ofrece una buena experiencia si abre una página de carta que cargue rápido y se lea bien en el móvil, en lugar de un PDF.' },
      { q: '¿Tengo que mostrar los alérgenos en la carta en España?', a: 'La información sobre los catorce alérgenos de la normativa europea debe estar a disposición del cliente en la comida que sirves. Una carta con iconos de alérgenos claros es la forma más sencilla, pero confirma las normas concretas de presentación con la administración local.' },
      { q: '¿Hay que traducir los nombres de los platos?', a: 'Suele funcionar mejor mantener el nombre en español y añadir debajo una breve explicación en inglés. Así se conserva el carácter del plato y los visitantes piden con seguridad.' },
      { q: '¿Cada cuánto hay que actualizar la carta digital?', a: 'Cada vez que algo cambie. A diferencia de una carta impresa o en PDF, una página web puede mostrar precios nuevos, sugerencias y platos agotados el mismo día.' },
      { q: '¿Cuánto cuesta una carta digital para restaurante?', a: 'Una página de carta en tu web actual cuesta poco más que el tiempo de escribirla. Las plataformas de carta QR suelen tener un plan gratuito con límites y una cuota mensual para más funciones. Con una web nueva, la carta digital normalmente va incluida.' },
      { q: '¿Basta con una app gratuita de carta QR?', a: 'Puede servir para empezar, pero tu carta vive en su dominio, el diseño es genérico y tus QR dejan de funcionar si te vas. Una página de carta en tu propia web evita las tres cosas.' },
    ],
  },
]
