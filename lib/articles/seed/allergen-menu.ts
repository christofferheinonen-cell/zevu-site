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
    updatedAt: '2026-12-21T09:20:00.000Z',
    body: `
<p><strong>Short answer:</strong> under EU Regulation 1169/2011, and in Spain Royal Decree 126/2015, every place that serves food must be able to tell guests which of 14 regulated allergens each dish contains. The information has to be available before the guest orders, and you need it in writing, even if your staff also explain it in person. A clear allergen menu is the simplest way to do that.</p>
<p>This guide is practical information, not legal advice. If you are unsure about your situation, your regional health authority or your gestoría can confirm the details.</p>

<h2>The 14 allergens you must declare</h2>
<ol>
<li>Cereals containing gluten (wheat, rye, barley, oats, spelt)</li>
<li>Crustaceans</li>
<li>Eggs</li>
<li>Fish</li>
<li>Peanuts</li>
<li>Soybeans</li>
<li>Milk, including lactose</li>
<li>Tree nuts (almonds, hazelnuts, walnuts, cashews and others)</li>
<li>Celery</li>
<li>Mustard</li>
<li>Sesame</li>
<li>Sulphites above 10 mg/kg (common in wine, vinegar and dried fruit)</li>
<li>Lupin</li>
<li>Molluscs</li>
</ol>

<h2>How to make an allergen menu</h2>
<p>The most common approach is a small icon or number next to each dish, with a key at the bottom of the menu. It is clear, it works across languages, and guests with allergies know to look for it.</p>
<p>Whatever format you choose, three things matter:</p>
<ul>
<li><strong>It must be accurate for today’s dish.</strong> A new supplier, a different bread or a sauce made another way can change the allergens.</li>
<li><strong>It must be easy to find before ordering.</strong> Not in a folder in the kitchen.</li>
<li><strong>Staff must know it.</strong> Guests will ask, and “I think so” is not an answer.</li>
</ul>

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
<li>Available in writing before ordering, in Spanish and English</li>
<li>Staff briefed on where to find it</li>
</ul>
<p>Every website we build includes a digital menu with allergens on the El Menú package and above. Want to see how yours would look? Get a <a href="/demo">free demo of your new website within 24 hours</a>.</p>
`,
    faqs: [
      { q: 'Which allergens must restaurants declare in Spain?', a: 'Fourteen: cereals with gluten, crustaceans, eggs, fish, peanuts, soybeans, milk, tree nuts, celery, mustard, sesame, sulphites above 10 mg/kg, lupin and molluscs.' },
      { q: 'Is it enough for the waiter to tell guests about allergens?', a: 'Staff can explain allergens in person, but the information should also exist in writing and be available before the guest orders. Check with your regional health authority for the exact requirements where you are.' },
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
    updatedAt: '2026-12-21T09:25:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> según el Reglamento (UE) 1169/2011 y, en España, el Real Decreto 126/2015, todo establecimiento que sirve comida debe poder informar de cuáles de los 14 alérgenos regulados contiene cada plato. La información tiene que estar disponible antes de que el cliente pida, y debe existir por escrito, aunque el personal también la explique de palabra. Una carta de alérgenos clara es la forma más sencilla de cumplirlo.</p>
<p>Esta guía es información práctica, no asesoramiento legal. Si tienes dudas sobre tu caso, la autoridad sanitaria de tu comunidad o tu gestoría pueden confirmarte los detalles.</p>

<h2>Los 14 alérgenos que debes indicar</h2>
<ol>
<li>Cereales con gluten (trigo, centeno, cebada, avena, espelta)</li>
<li>Crustáceos</li>
<li>Huevos</li>
<li>Pescado</li>
<li>Cacahuetes</li>
<li>Soja</li>
<li>Leche, incluida la lactosa</li>
<li>Frutos de cáscara (almendras, avellanas, nueces, anacardos y otros)</li>
<li>Apio</li>
<li>Mostaza</li>
<li>Sésamo</li>
<li>Sulfitos por encima de 10 mg/kg (habituales en vino, vinagre y frutas secas)</li>
<li>Altramuces</li>
<li>Moluscos</li>
</ol>

<h2>Cómo hacer tu carta de alérgenos</h2>
<p>Lo más habitual es un pequeño icono o número junto a cada plato, con una leyenda al final de la carta. Es claro, funciona en cualquier idioma y quien tiene alergias sabe buscarlo.</p>
<p>Elijas el formato que elijas, importan tres cosas:</p>
<ul>
<li><strong>Que sea correcto para el plato de hoy.</strong> Un proveedor nuevo, otro pan o una salsa hecha de otra forma pueden cambiar los alérgenos.</li>
<li><strong>Que se encuentre fácil antes de pedir.</strong> No en una carpeta en la cocina.</li>
<li><strong>Que el personal lo conozca.</strong> El cliente preguntará, y “creo que sí” no es una respuesta.</li>
</ul>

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
<li>Disponible por escrito antes de pedir, en español e inglés</li>
<li>Personal informado de dónde encontrarlo</li>
</ul>
<p>Todas las webs que hacemos a partir del paquete El Menú incluyen carta digital con alérgenos. ¿Quieres ver cómo quedaría la tuya? Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>.</p>
`,
    faqs: [
      { q: '¿Qué alérgenos debe indicar un restaurante en España?', a: 'Catorce: cereales con gluten, crustáceos, huevos, pescado, cacahuetes, soja, leche, frutos de cáscara, apio, mostaza, sésamo, sulfitos por encima de 10 mg/kg, altramuces y moluscos.' },
      { q: '¿Basta con que el camarero informe de los alérgenos?', a: 'El personal puede explicarlos de palabra, pero la información también debe existir por escrito y estar disponible antes de pedir. Consulta con la autoridad sanitaria de tu comunidad los requisitos exactos.' },
      { q: '¿El menú del día también tiene que indicar alérgenos?', a: 'Sí. La norma se aplica a todos los platos que sirves, incluidos el menú del día y las sugerencias de la pizarra.' },
      { q: '¿Se pueden indicar los alérgenos en una carta con QR?', a: 'Sí, una carta digital es una buena forma de mostrarlos y mantenerlos al día. Conviene tener también una versión escrita para quien no quiera usar el móvil.' },
    ],
  },
]
