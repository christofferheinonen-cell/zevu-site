import type { Article } from '../types'

const group = 'menu-translation'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const menuTranslation: Article[] = [
  {
    ...base,
    id: 'seed-menu-translation-en',
    locale: 'en',
    slug: 'translate-your-menu-restaurant',
    title: 'How to translate your menu without embarrassing yourself',
    metaTitle: 'How to Translate Your Menu Without Embarrassing Mistakes',
    metaDescription: 'How to translate your menu so tourists understand it and order more: which names to keep in Spanish, how to describe a dish, and mistakes that make them laugh.',
    focusKeyword: 'translate your menu',
    excerpt: 'Somewhere in Spain, a tourist is reading about “clams to the sailor”. Here’s how to write a menu in another language that sells the dish and doesn’t end up in a WhatsApp group.',
    publishAt: '2027-01-15T09:10:00.000Z',
    updatedAt: '2027-01-15T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> to translate your menu well, keep the famous names in Spanish and explain each dish in a few plain words: what it is, how you cook it and what comes with it. Don’t paste the whole menu into a free translator and print the result. Ask someone who grew up speaking the language to read it before your guests do.</p>

<h2>Why the word-for-word version fails</h2>
<p>Many dishes have names that say nothing about the food. “Ropa vieja” means old clothes. “Pulpo a feira” has nothing to do with buying an octopus at a fair. A translator that goes word by word gives you these:</p>
<ul>
<li>“Almejas a la marinera” becomes “clams to the sailor”</li>
<li>“Entrecot al punto” becomes “entrecote to the point”</li>
<li>“Solomillo al vino” can come out as “sirloin came”, because “vino” means both “wine” and “he came”</li>
</ul>
<p>Guests laugh, take a photo and order the one thing they recognise. You lose the sale of the dish you’re proud of.</p>

<h2>Keep the name, explain the dish</h2>
<p>Visitors came to Spain to eat Spanish food, so leave them the real name. Add one line underneath:</p>
<ul>
<li><strong>Salmorejo:</strong> cold, thick tomato and bread soup with egg and cured ham</li>
<li><strong>Croquetas de jamón:</strong> crisp fried bites with a creamy ham filling</li>
<li><strong>Almejas a la marinera:</strong> clams in a white wine, garlic and paprika sauce</li>
<li><strong>Rabo de toro:</strong> oxtail, slowly cooked in red wine until it falls off the bone</li>
</ul>
<p>Now they can ask for it by name, and they know what will arrive.</p>

<h2>Translate your menu in five steps</h2>
<ol>
<li><strong>Shorten it first.</strong> Every dish you remove is one you don’t have to translate, print and explain.</li>
<li><strong>Write the explanation in your own language.</strong> What is it, how is it cooked, what comes with it? Write it as you’d say it at the table.</li>
<li><strong>Translate the explanation, not the name.</strong> A free translator does far better with “squid cooked in its own ink, with white rice” than with “chipirones en su tinta”.</li>
<li><strong>Ask a native speaker to read it.</strong> A regular from Manchester or a teacher at the language school may do it for a good dinner. For a long menu or a language that nobody around you speaks, pay a translator.</li>
<li><strong>Test it on a guest.</strong> Watch where they stop reading and ask what they don’t understand. Correct that line.</li>
</ol>

<h2>Take care with allergens</h2>
<p>A funny mistake costs you a laugh. A mistake with nuts or shellfish can send someone to hospital. Don’t trust an automatic translation for allergens. Use the same list and the same symbols in every language, and have a person check them against the original. Our guide to the <a href="/blog/allergen-menu-spain">allergen menu in Spain</a> explains what you need to show.</p>

<h2>Which languages do you need?</h2>
<p>Start with English, because many visitors from other countries read it too. Before you add another, look at who sits at your tables. For two weeks, write down where your foreign guests come from. If one country stands out, translate for them next.</p>
<p>Two languages kept up to date are worth more than six from three seasons ago. Each time you change a price or a dish, you have to change it in all of them.</p>

<h2>Small things tourists notice</h2>
<ul>
<li><strong>Say what a portion means.</strong> Explain “tapa”, “media ración” and “ración”, and for how many people each one is.</li>
<li><strong>Say if a price is per person,</strong> above all for rice dishes with a minimum of two.</li>
<li><strong>Mention the bread</strong> if you charge for it. It’s a classic reason for a bad review.</li>
<li><strong>Leave out the flags.</strong> Write “English” or “Deutsch”. An Irish guest reads English too.</li>
<li><strong>Use the same prices in every language.</strong> A tourist who finds two prices will tell the whole internet.</li>
</ul>

<h2>Put it where they decide</h2>
<p>Most visitors choose from their phone, before they reach your door. If the translated menu exists only on paper, it arrives too late. Put it on your website as a normal page, so that a phone can open it quickly and people can find it on Google. A menu on screen is also easier to correct: you change one line and there’s nothing to reprint. We cover the options in our <a href="/blog/digital-menu-restaurant">guide to digital menus</a>.</p>

<h2>Start with ten dishes</h2>
<p>Choose the ten you sell most to visitors. Write one clear line for each, have it checked and put it online this week. The rest can wait.</p>
<p>All the websites we build come in Spanish and English. Get a <a href="/demo">free demo of your new website within 24 hours</a>, with your own menu on it. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'Can I use Google Translate for my restaurant menu?', a: 'It can help with plain descriptions, but not with dish names, and never rely on it for allergens. Always ask a native speaker to read the result before you publish it.' },
      { q: 'Should I translate the names of Spanish dishes?', a: 'Keep the original name and add a short explanation of what it is and how you cook it. Guests learn what to ask for and know what they will get.' },
      { q: 'What languages should a restaurant menu be in?', a: 'In Spain, start with Spanish and English. Add another only if many of your guests speak it and you can keep it up to date.' },
    ],
  },
  {
    ...base,
    id: 'seed-menu-translation-es',
    locale: 'es',
    slug: 'traducir-la-carta-restaurante',
    title: 'Cómo traducir la carta de tu restaurante sin hacer el ridículo',
    metaTitle: 'Cómo traducir la carta de tu restaurante sin errores',
    metaDescription: 'Cómo traducir la carta de tu restaurante para que el turista la entienda y pida más: qué nombres dejar en español, cómo explicar un plato y qué evitar.',
    focusKeyword: 'traducir la carta',
    excerpt: 'En algún lugar de España, un turista está leyendo “clams to the sailor”. Así puedes tener una carta en otro idioma que venda el plato y no acabe en un grupo de WhatsApp.',
    publishAt: '2027-01-15T09:15:00.000Z',
    updatedAt: '2027-01-15T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para traducir la carta bien, deja en español los nombres conocidos y explica cada plato con pocas palabras: qué es, cómo lo cocinas y con qué va. No pegues la carta entera en un traductor gratuito para imprimir lo que salga. Pide a alguien que hable ese idioma desde pequeño que la lea antes que tus clientes.</p>

<h2>Por qué falla la traducción palabra por palabra</h2>
<p>Muchos platos tienen nombres que no dicen nada de la comida. La “ropa vieja” no es ropa, y el “pulpo a feira” no se compra en ninguna feria. Un traductor que va palabra por palabra te deja cosas así:</p>
<ul>
<li>“Almejas a la marinera” se convierte en “clams to the sailor”, almejas al marinero</li>
<li>“Entrecot al punto” acaba en “entrecote to the point”, un entrecot que va al grano</li>
<li>“Solomillo al vino” puede salir como “sirloin came”, el solomillo que vino</li>
</ul>
<p>El turista se ríe, hace una foto y pide lo único que reconoce. Y tú no vendes el plato del que más orgulloso estás.</p>

<h2>Deja el nombre y explica el plato</h2>
<p>Quien viene a España quiere comer comida española, así que déjale el nombre de verdad. Añade una línea debajo, por ejemplo en inglés:</p>
<ul>
<li><strong>Salmorejo:</strong> cold, thick tomato and bread soup with egg and cured ham</li>
<li><strong>Croquetas de jamón:</strong> crisp fried bites with a creamy ham filling</li>
<li><strong>Almejas a la marinera:</strong> clams in a white wine, garlic and paprika sauce</li>
<li><strong>Rabo de toro:</strong> oxtail, slowly cooked in red wine until it falls off the bone</li>
</ul>
<p>Así pueden pedirlo por su nombre y saben qué les va a llegar. Puedes copiar estas líneas si tus platos son iguales.</p>

<h2>Cómo traducir la carta en cinco pasos</h2>
<ol>
<li><strong>Acórtala primero.</strong> Cada plato que quitas es uno menos que traducir, imprimir y explicar.</li>
<li><strong>Escribe la explicación en español.</strong> ¿Qué es, cómo se hace, con qué va? Como se lo dirías en la mesa.</li>
<li><strong>Traduce la explicación, no el nombre.</strong> Un traductor gratuito se defiende mucho mejor con “calamares pequeños cocinados en su tinta, con arroz blanco” que con “chipirones en su tinta”.</li>
<li><strong>Pide a un nativo que la lea.</strong> Un cliente de Manchester o alguien de la academia de idiomas quizá lo haga por una buena cena. Si la carta es larga o nadie de tu entorno habla el idioma, paga a un traductor.</li>
<li><strong>Pruébala con un cliente.</strong> Mira dónde se para y pregúntale qué no entiende. Corrige esa línea.</li>
</ol>

<h2>Cuidado con los alérgenos</h2>
<p>Un error gracioso te cuesta unas risas. Un error con los frutos secos o el marisco puede mandar a alguien al hospital. No te fíes de una traducción automática para los alérgenos. Usa la misma lista y los mismos símbolos en todos los idiomas, y que una persona los compare con el original. En la guía de la <a href="/es/blog/carta-de-alergenos-restaurante">carta de alérgenos</a> explicamos qué tienes que mostrar.</p>

<h2>¿Qué idiomas necesitas?</h2>
<p>Empieza por el inglés, porque también lo leen muchos turistas de otros países. Antes de añadir otro, fíjate en quién se sienta en tus mesas. Durante dos semanas, apunta de dónde son tus clientes extranjeros. Si destaca un país, ese es el siguiente idioma.</p>
<p>Valen más dos idiomas al día que seis de hace tres temporadas. Cada vez que cambias un precio o un plato, tienes que cambiarlo en todos.</p>

<h2>Detalles en los que se fija el turista</h2>
<ul>
<li><strong>Explica las raciones.</strong> Qué es una tapa, media ración y ración, y para cuántas personas es cada una.</li>
<li><strong>Di si el precio es por persona,</strong> sobre todo en los arroces con mínimo de dos.</li>
<li><strong>Avisa del pan</strong> si lo cobras. Es un clásico de las malas reseñas.</li>
<li><strong>Quita las banderas.</strong> Pon “English” o “Deutsch”. Un irlandés también lee en inglés.</li>
<li><strong>Los mismos precios en todos los idiomas.</strong> El turista que encuentra dos precios se lo cuenta a todo internet.</li>
</ul>

<h2>Ponla donde deciden</h2>
<p>La mayoría elige desde el móvil, antes de llegar a tu puerta. Si la carta traducida solo está en papel, llega tarde. Ponla en tu web como una página normal, para que se abra rápido en el móvil y se encuentre en Google. En pantalla también se corrige mejor: cambias una línea y no hay que imprimir nada. Tienes las opciones en la guía de la <a href="/es/blog/carta-digital-restaurante">carta digital</a>.</p>

<h2>Empieza por diez platos</h2>
<p>Elige los diez que más vendes a los turistas. Escribe una línea clara para cada uno, que alguien la revise y ponla online esta semana. El resto puede esperar.</p>
<p>Todas las webs que hacemos están en español y en inglés. Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>, con tu propia carta. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Puedo usar Google Translate para la carta de mi restaurante?', a: 'Te puede ayudar con descripciones sencillas, pero no con los nombres de los platos, y no confíes en él para los alérgenos. Pide siempre a un nativo que lea el resultado antes de publicarlo.' },
      { q: '¿Hay que traducir los nombres de los platos españoles?', a: 'Deja el nombre original y añade una explicación corta de qué es y cómo lo cocinas. Así el cliente aprende a pedirlo y sabe qué va a recibir.' },
      { q: '¿En qué idiomas debe estar la carta de un restaurante?', a: 'En España, empieza por español e inglés. Añade otro solo si lo hablan muchos de tus clientes y puedes mantenerlo al día.' },
    ],
  },
]
