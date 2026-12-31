import type { Article } from '../types'

const group = 'allergen-menu'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const allergenMenu: Article[] = [
  {
    ...base,
    id: 'seed-allergen-menu-en',
    locale: 'en',
    slug: 'allergen-menu-spain',
    title: 'Allergens on your menu: what restaurants in Spain must show',
    metaTitle: 'Allergen Menu Rules for Restaurants in Spain',
    metaDescription: 'Which 14 allergens restaurants and bars in Spain must declare, how to show them on an allergen menu, and why a digital menu makes it easier to stay compliant.',
    focusKeyword: 'allergen menu',
    excerpt: 'Every restaurant, bar and café in Spain has to tell guests which of the 14 regulated allergens are in each dish. Here’s what that means in practice, and the simplest way to keep it right when the menu changes.',
    publishAt: '2026-12-21T09:20:00.000Z',
    updatedAt: '2026-12-31T09:45:00.000Z',
    body: `
<p><strong>Short answer:</strong> under <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" target="_blank" rel="noopener noreferrer">Regulation (EU) 1169/2011</a> and, in Spain, <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293" target="_blank" rel="noopener noreferrer">Royal Decree 126/2015</a>, every place that serves food must be able to tell guests which of 14 regulated allergens each dish contains. Guests must be able to get the information before they finish buying, at no extra cost, so in practice before they order. Your staff can explain it in person, but only if it is also recorded in writing or electronically, and a visible notice tells guests where to find it or to ask the staff. A clear allergen menu is the simplest way to do that.</p>
<p>This guide is practical information, not legal advice. If you are unsure about your situation, your regional health authority or your gestoría can confirm the details.</p>

<h2>The 14 allergens you must declare</h2>
<ol>
<li>Cereals containing gluten (wheat, rye, barley, oats, spelt, kamut)</li>
<li>Crustaceans</li>
<li>Eggs</li>
<li>Fish</li>
<li>Peanuts</li>
<li>Soybeans</li>
<li>Milk, including lactose</li>
<li>Tree nuts (almonds, hazelnuts, walnuts, cashews, pecans, Brazil nuts, pistachios and macadamias)</li>
<li>Celery</li>
<li>Mustard</li>
<li>Sesame</li>
<li>Sulphites above 10 mg/kg or 10 mg/litre (common in wine, vinegar and dried fruit)</li>
<li>Lupin</li>
<li>Molluscs</li>
</ol>

<h2>What must be in writing, and when</h2>
<p><a href="https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293" target="_blank" rel="noopener noreferrer">Royal Decree 126/2015</a> covers food served without packaging, which includes what restaurants, bars and cafés serve. These are the main points of articles 6 and 10:</p>
<ul>
<li><strong>In writing is the default,</strong> on a label or a sign next to the food. For allergens you can use other means, such as a menu.</li>
<li><strong>Before the purchase is completed,</strong> and at no extra cost to the guest.</li>
<li><strong>In person is allowed,</strong> if the information is also recorded in writing or electronically at your venue, where staff, inspectors and guests who ask can easily get to it.</li>
<li><strong>A notice is required.</strong> It must be easy to see and read, and say where the allergen information is, or that guests can ask the staff. You don’t need it if the allergens are on a label or sign right by the food.</li>
<li><strong>In Spanish, at least.</strong> English and other languages are a welcome extra, not a replacement.</li>
</ul>

<h2>How to make an allergen menu</h2>
<p>The most common approach is a small icon or number next to each dish, with a key at the bottom of the menu. It is clear, it works across languages, and guests with allergies know to look for it.</p>
<p>Whatever format you choose, three things matter:</p>
<ul>
<li><strong>It must be accurate for today’s dish.</strong> A new supplier, a different bread or a sauce made another way can change the allergens.</li>
<li><strong>It must be easy to find before ordering.</strong> Not in a folder in the kitchen.</li>
<li><strong>Staff must know it.</strong> Guests will ask, and “I think so” is not an answer.</li>
</ul>
<p><strong>Free template:</strong> print our A4 allergen sheet, with a column for the dish and one for each of the 14 allergens. Download the PDF <a href="/downloads/plantilla-alergenos-a4.pdf">in Spanish</a> or <a href="/downloads/allergen-template-a4.pdf">in English</a>, no sign-up needed. Fill in the Spanish one for your records, because the information has to be available in Spanish. The sheet doesn’t replace the notice for guests.</p>

<h2>Daily specials are where most places slip</h2>
<p>The printed menu is usually fine. The risk is the menú del día, the chalkboard and tonight’s special: they change often and rarely come with allergen information. If you change dishes daily, you need a way to update allergens just as fast.</p>

<h2>Why a digital menu makes this easier</h2>
<p>A menu that is a real web page, opened from a QR code or your website, solves most of the problem:</p>
<ul>
<li>You update a dish once and the allergens change everywhere, the same day.</li>
<li>Guests can filter or scan for what they need to avoid, in their own language.</li>
<li>Nothing needs reprinting when a recipe changes.</li>
<li>Google can read it, which helps people searching for “gluten-free restaurant near me” find you.</li>
</ul>
<p>Keep a printed or written version available too, for guests who prefer it or don’t use a phone. We cover the rest of what makes a good online menu in our guide to <a href="/blog/digital-menu-restaurant">digital menus for restaurants</a>.</p>

<h2>A quick checklist</h2>
<ul>
<li>Every dish marked with its allergens, using the 14 regulated groups</li>
<li>A clear key that explains the icons or numbers</li>
<li>Daily specials and drinks included, not just the main menu</li>
<li>Updated whenever a recipe or supplier changes</li>
<li>Recorded in writing or electronically, in Spanish at least, and available before ordering</li>
<li>A visible notice that says where to find it or to ask the staff</li>
<li>Staff briefed on where to find it</li>
</ul>
<p>Every website we build for restaurants, bars and cafés includes a digital menu with allergens. Want to see how yours would look? Get a <a href="/demo">free demo of your new website within 24 hours</a>.</p>
`,
    faqs: [
      { q: 'Which allergens must restaurants declare in Spain?', a: 'Fourteen: cereals with gluten, crustaceans, eggs, fish, peanuts, soybeans, milk, tree nuts, celery, mustard, sesame, sulphites above 10 mg/kg or 10 mg/litre, lupin and molluscs.' },
      { q: 'Is it enough for the waiter to tell guests about allergens?', a: 'Only if two conditions are met. The information must also be recorded in writing or electronically at your venue, where staff, inspectors and guests who ask can easily see it. And a visible notice must say where the information is or that guests can ask the staff. This is set out in article 6 of Royal Decree 126/2015.' },
      { q: 'Do daily specials need allergen information too?', a: 'Yes. The rules apply to every dish you serve, including the menú del día and specials on a chalkboard.' },
      { q: 'Can allergen information be on a QR code menu?', a: 'Yes, a digital menu is a good way to show allergens and keep them current. It is wise to also keep a written version for guests who don’t want to use a phone.' },
    ],
  },
  {
    ...base,
    id: 'seed-allergen-menu-es',
    locale: 'es',
    slug: 'carta-de-alergenos-restaurante',
    title: 'Carta de alérgenos: qué debe indicar un restaurante en España',
    metaTitle: 'Carta de alérgenos para restaurantes: los 14 alérgenos',
    metaDescription: 'Qué 14 alérgenos deben indicar restaurantes y bares en España, cómo mostrarlos en tu carta de alérgenos y por qué una carta digital ayuda a cumplir la norma.',
    focusKeyword: 'carta de alérgenos',
    excerpt: 'Todo restaurante, bar y cafetería en España debe informar de cuáles de los 14 alérgenos regulados lleva cada plato. Te contamos qué significa en la práctica y la forma más sencilla de tenerlo al día cuando cambia la carta.',
    publishAt: '2026-12-21T09:25:00.000Z',
    updatedAt: '2026-12-31T09:45:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> según el <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj/spa" target="_blank" rel="noopener noreferrer">Reglamento (UE) 1169/2011</a> y, en España, el <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293" target="_blank" rel="noopener noreferrer">Real Decreto 126/2015</a>, todo establecimiento que sirve comida debe poder informar de cuáles de los 14 alérgenos regulados contiene cada plato. El cliente debe poder consultarlo antes de terminar la compra y sin coste adicional, es decir, en la práctica, antes de pedir. El personal puede explicarlo de palabra, pero solo si la información también está registrada por escrito o en formato electrónico y un aviso visible indica dónde consultarla o que se puede preguntar al personal. Una carta de alérgenos clara es la forma más sencilla de cumplirlo.</p>
<p>Esta guía es información práctica, no asesoramiento legal. Si tienes dudas sobre tu caso, la autoridad sanitaria de tu comunidad o tu gestoría pueden confirmarte los detalles.</p>

<h2>Los 14 alérgenos que debes indicar</h2>
<ol>
<li>Cereales con gluten (trigo, centeno, cebada, avena, espelta, kamut)</li>
<li>Crustáceos</li>
<li>Huevos</li>
<li>Pescado</li>
<li>Cacahuetes</li>
<li>Soja</li>
<li>Leche, incluida la lactosa</li>
<li>Frutos de cáscara (almendras, avellanas, nueces, anacardos, pacanas, nueces de Brasil, pistachos y macadamias)</li>
<li>Apio</li>
<li>Mostaza</li>
<li>Sésamo</li>
<li>Sulfitos por encima de 10 mg/kg o 10 mg/litro (habituales en vino, vinagre y frutas secas)</li>
<li>Altramuces</li>
<li>Moluscos</li>
</ol>

<h2>Qué debe constar por escrito y cuándo</h2>
<p>El <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2015-2293" target="_blank" rel="noopener noreferrer">Real Decreto 126/2015</a> regula los alimentos que se sirven sin envasar, y eso incluye lo que sirven restaurantes, bares y cafeterías. Esto es lo principal de sus artículos 6 y 10:</p>
<ul>
<li><strong>Por escrito, como norma general,</strong> en una etiqueta o un cartel junto al alimento. Para los alérgenos se permiten otros medios, como la carta.</li>
<li><strong>Antes de que termine la compra</strong> y sin coste adicional para el cliente.</li>
<li><strong>De palabra también vale,</strong> si la información está además registrada en tu local, por escrito o en formato electrónico, y pueden acceder a ella con facilidad el personal, los inspectores y los clientes que la pidan.</li>
<li><strong>Hace falta un aviso.</strong> Tiene que verse y leerse bien, e indicar dónde está la información sobre alérgenos o que se puede preguntar al personal. No es necesario si los alérgenos figuran en una etiqueta o un cartel junto al propio alimento.</li>
<li><strong>Al menos en castellano.</strong> El inglés y otros idiomas ayudan, pero no lo sustituyen.</li>
</ul>

<h2>Cómo hacer tu carta de alérgenos</h2>
<p>Lo más habitual es un pequeño icono o número junto a cada plato, con una leyenda al final de la carta. Es claro, funciona en cualquier idioma y quien tiene alergias sabe buscarlo.</p>
<p>Elijas el formato que elijas, importan tres cosas:</p>
<ul>
<li><strong>Que sea correcto para el plato de hoy.</strong> Un proveedor nuevo, otro pan o una salsa hecha de otra forma pueden cambiar los alérgenos.</li>
<li><strong>Que se encuentre fácil antes de pedir.</strong> No en una carpeta en la cocina.</li>
<li><strong>Que el personal lo conozca.</strong> El cliente preguntará, y “creo que sí” no es una respuesta.</li>
</ul>
<p><strong>Plantilla gratuita:</strong> imprime nuestra tabla de alérgenos en A4, con una columna para el plato y una para cada uno de los 14 alérgenos. Descarga el PDF <a href="/downloads/plantilla-alergenos-a4.pdf">en español</a> o <a href="/downloads/allergen-template-a4.pdf">en inglés</a>, sin registrarte. Rellena siempre la versión en español, porque la información tiene que estar al menos en castellano. La tabla no sustituye al aviso para los clientes.</p>

<h2>El menú del día es donde más se falla</h2>
<p>La carta impresa suele estar bien. El riesgo está en el menú del día, la pizarra y las sugerencias: cambian a menudo y casi nunca llevan alérgenos. Si cambias platos cada día, necesitas una forma de actualizar los alérgenos igual de rápido.</p>

<h2>Por qué una carta digital lo pone más fácil</h2>
<p>Una carta que es una página web de verdad, abierta desde un QR o desde tu web, resuelve casi todo el problema:</p>
<ul>
<li>Cambias un plato una vez y los alérgenos se actualizan en todas partes, en el mismo día.</li>
<li>El cliente puede ver qué evitar en su propio idioma.</li>
<li>No hay que reimprimir nada cuando cambia una receta.</li>
<li>Google puede leerla, lo que ayuda a que te encuentre quien busca “restaurante sin gluten cerca de mí”.</li>
</ul>
<p>Ten también una versión impresa o escrita para quien la prefiera o no use el móvil. Contamos el resto de lo que hace buena una carta online en nuestra guía de <a href="/es/blog/carta-digital-restaurante">carta digital para restaurantes</a>.</p>

<h2>Lista rápida de comprobación</h2>
<ul>
<li>Cada plato con sus alérgenos, según los 14 grupos regulados</li>
<li>Una leyenda clara que explique los iconos o números</li>
<li>Menú del día, sugerencias y bebidas incluidos, no solo la carta</li>
<li>Actualizado cada vez que cambia una receta o un proveedor</li>
<li>Registrado por escrito o en formato electrónico, al menos en castellano, y disponible antes de pedir</li>
<li>Un aviso visible que indique dónde consultarlo o que se puede preguntar al personal</li>
<li>Personal informado de dónde encontrarlo</li>
</ul>
<p>Todas las webs que hacemos para restaurantes, bares y cafeterías incluyen carta digital con alérgenos. ¿Quieres ver cómo quedaría la tuya? Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>.</p>
`,
    faqs: [
      { q: '¿Qué alérgenos debe indicar un restaurante en España?', a: 'Catorce: cereales con gluten, crustáceos, huevos, pescado, cacahuetes, soja, leche, frutos de cáscara, apio, mostaza, sésamo, sulfitos por encima de 10 mg/kg o 10 mg/litro, altramuces y moluscos.' },
      { q: '¿Basta con que el camarero informe de los alérgenos?', a: 'Solo si se cumplen dos condiciones. La información debe estar también registrada en el local, por escrito o en formato electrónico, y ser fácil de consultar para el personal, los inspectores y los clientes que la pidan. Y un aviso visible debe indicar dónde está la información o que se puede preguntar al personal. Lo establece el artículo 6 del Real Decreto 126/2015.' },
      { q: '¿El menú del día también tiene que indicar alérgenos?', a: 'Sí. La norma se aplica a todos los platos que sirves, incluidos el menú del día y las sugerencias de la pizarra.' },
      { q: '¿Se pueden indicar los alérgenos en una carta con QR?', a: 'Sí, una carta digital es una buena forma de mostrarlos y mantenerlos al día. Conviene tener también una versión escrita para quien no quiera usar el móvil.' },
    ],
  },
]
