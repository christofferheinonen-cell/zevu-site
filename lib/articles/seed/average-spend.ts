import type { Article } from '../types'

const group = 'average-spend'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const averageSpend: Article[] = [
  {
    ...base,
    id: 'seed-average-spend-en',
    locale: 'en',
    slug: 'increase-average-spend-restaurant',
    title: 'How to increase average spend with a better-designed menu',
    metaTitle: 'How to Increase Average Spend With a Better Menu',
    metaDescription: 'How to increase average spend per guest without raising prices: menu layout, descriptions, pairings, set menus and how your team suggests extras.',
    focusKeyword: 'increase average spend',
    excerpt: 'Filling more tables is hard. Earning a little more from each one is often easier. Here’s how menu design and small habits raise average spend without feeling pushy.',
    publishAt: '2027-01-07T09:10:00.000Z',
    updatedAt: '2027-01-07T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> to increase average spend, make it easy for guests to discover the dishes you most want to sell, suggest natural additions like a starter to share, a pairing or a dessert, and offer set menus that feel like good value. A clear, well-designed menu and a team that recommends with confidence do more than raising prices.</p>

<h2>Start with your numbers</h2>
<p>Know which dishes are popular and which earn the most. The dishes that are both deserve the best spots on your menu. Popular dishes with thin margins may need a price review or a cheaper recipe. Dishes that are neither are candidates to remove.</p>

<h2>Menu layout that guides the eye</h2>
<ul>
<li><strong>Fewer choices.</strong> Long menus slow decisions and push guests towards the cheapest safe option.</li>
<li><strong>Highlight a few dishes.</strong> A box, a small mark, or “our signature” draws attention to what you want to sell.</li>
<li><strong>Clean prices.</strong> Prices written simply, without a column of euro signs lined up for comparison.</li>
<li><strong>Short, appetising descriptions.</strong> Where the ingredient comes from and how it’s cooked, in one line.</li>
</ul>

<h2>Suggest the natural next step</h2>
<ul>
<li>A starter to share on every table</li>
<li>A suggested wine or vermouth next to each main</li>
<li>Desserts and coffee mentioned before the guest asks for the bill</li>
<li>Bread, olives or water offered clearly, with the price stated</li>
</ul>
<p>Train your team to recommend one specific dish they love, not to list everything.</p>

<h2>Set menus that feel generous</h2>
<p>A tasting menu, a menu for two, or a weekend set lunch raises spend per head and makes deciding easier. Price it so guests feel they get more than ordering separately.</p>

<h2>Your digital menu can do this too</h2>
<p>A menu as a web page, opened from a QR code or your website, can show photos of signature dishes, suggest pairings and keep allergens up to date. See our guides to <a href="/blog/digital-menu-restaurant">digital menus</a> and <a href="/blog/allergen-menu-spain">allergen menus</a>.</p>
<h2>To increase average spend: a checklist</h2>
<ul>
<li>Know which dishes are popular and which earn the most</li>
<li>A shorter menu with a few highlighted signature dishes</li>
<li>Prices written simply, without a column of euro signs</li>
<li>A suggested pairing next to each main</li>
<li>Desserts and coffee offered before the bill</li>
<li>A set menu or menu for two that feels like good value</li>
<li>Staff who recommend one dish they genuinely love</li>
</ul>
<p>Want a digital menu designed to sell your best dishes? Get a <a href="/demo">free demo of your new website within 24 hours</a>, and only pay if you like it.</p>
`,
    faqs: [
      { q: 'How can a restaurant increase average spend per guest?', a: 'Highlight your best dishes on the menu, suggest starters, pairings and desserts naturally, offer set menus that feel like good value, and train staff to recommend specific dishes.' },
      { q: 'Does a shorter menu increase spend?', a: 'Often, yes. Fewer, clearer choices help guests decide and make it easier to guide them towards your signature dishes.' },
      { q: 'Can a QR code menu help increase sales?', a: 'Yes, if it is a real web page with photos, pairings and clear sections, rather than a PDF.' },
    ],
  },
  {
    ...base,
    id: 'seed-average-spend-es',
    locale: 'es',
    slug: 'subir-el-ticket-medio',
    title: 'Cómo subir el ticket medio con una carta mejor diseñada',
    metaTitle: 'Cómo subir el ticket medio de tu restaurante',
    metaDescription: 'Cómo subir el ticket medio por cliente sin subir precios: diseño de la carta, descripciones, maridajes, menús cerrados y cómo sugiere extras tu equipo.',
    focusKeyword: 'subir el ticket medio',
    excerpt: 'Llenar más mesas cuesta. Ganar un poco más con cada una suele ser más fácil. Así el diseño de la carta y algunos hábitos suben el ticket medio sin resultar pesados.',
    publishAt: '2027-01-07T09:15:00.000Z',
    updatedAt: '2027-01-07T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para subir el ticket medio, pon fácil que el cliente descubra los platos que más te interesa vender, sugiere añadidos naturales como un entrante para compartir, un maridaje o un postre, y ofrece menús cerrados que parezcan una buena compra. Una carta clara y bien diseñada y un equipo que recomienda con seguridad hacen más que subir precios.</p>

<h2>Empieza por tus números</h2>
<p>Ten claro qué platos se venden más y cuáles te dejan más margen. Los que cumplen las dos cosas merecen los mejores sitios de la carta. Los populares con poco margen quizá necesitan revisar precio o receta. Los que no cumplen ninguna son candidatos a salir.</p>

<h2>Una carta que guía la mirada</h2>
<ul>
<li><strong>Menos opciones.</strong> Las cartas largas frenan la decisión y empujan hacia la opción barata y segura.</li>
<li><strong>Destaca unos pocos platos.</strong> Un recuadro, una marca o “nuestro plato estrella” dirigen la atención a lo que quieres vender.</li>
<li><strong>Precios limpios.</strong> Escritos de forma sencilla, sin una columna de euros alineada para comparar.</li>
<li><strong>Descripciones cortas y apetecibles.</strong> De dónde viene el producto y cómo se cocina, en una línea.</li>
</ul>

<h2>Sugiere el siguiente paso natural</h2>
<ul>
<li>Un entrante para compartir en cada mesa</li>
<li>Un vino o vermut sugerido junto a cada principal</li>
<li>Postres y cafés mencionados antes de que pidan la cuenta</li>
<li>Pan, aceitunas o agua ofrecidos con claridad y con el precio indicado</li>
</ul>
<p>Enseña a tu equipo a recomendar un plato concreto que le guste, no a recitar toda la carta.</p>

<h2>Menús cerrados que parezcan generosos</h2>
<p>Un menú degustación, un menú para dos o un menú de fin de semana sube el gasto por persona y facilita la decisión. Ponle un precio con el que el cliente sienta que recibe más que pidiendo por separado.</p>

<h2>Tu carta digital también puede hacerlo</h2>
<p>Una carta como página web, abierta desde un QR o desde tu web, puede enseñar fotos de los platos estrella, sugerir maridajes y mantener los alérgenos al día. Mira nuestras guías de <a href="/es/blog/carta-digital-restaurante">carta digital</a> y <a href="/es/blog/carta-de-alergenos-restaurante">carta de alérgenos</a>.</p>
<h2>Para subir el ticket medio: lista rápida</h2>
<ul>
<li>Saber qué platos se venden más y cuáles dejan más margen</li>
<li>Una carta más corta con unos pocos platos estrella destacados</li>
<li>Precios escritos de forma sencilla, sin una columna de euros</li>
<li>Un maridaje sugerido junto a cada principal</li>
<li>Postres y cafés ofrecidos antes de la cuenta</li>
<li>Un menú cerrado o para dos que parezca buena compra</li>
<li>Un equipo que recomienda un plato que de verdad le gusta</li>
</ul>
<p>¿Quieres una carta digital pensada para vender tus mejores platos? Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a> y paga solo si te gusta.</p>
`,
    faqs: [
      { q: '¿Cómo puede un restaurante subir el ticket medio?', a: 'Destacando sus mejores platos en la carta, sugiriendo entrantes, maridajes y postres con naturalidad, ofreciendo menús cerrados que parezcan buena compra y enseñando al equipo a recomendar platos concretos.' },
      { q: '¿Una carta más corta sube el ticket medio?', a: 'A menudo sí. Menos opciones y más claras ayudan a decidir y facilitan guiar al cliente hacia tus platos estrella.' },
      { q: '¿Una carta con QR ayuda a vender más?', a: 'Sí, si es una página web de verdad con fotos, maridajes y secciones claras, y no un PDF.' },
    ],
  },
]
