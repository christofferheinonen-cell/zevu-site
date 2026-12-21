import type { Article } from '../types'

const group = 'hiring-web-designer'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const hiringWebDesigner: Article[] = [
  {
    ...base,
    id: 'seed-hiring-web-designer-en',
    locale: 'en',
    slug: 'hiring-restaurant-web-designer',
    title: '9 questions to ask before hiring a web designer for your restaurant',
    metaTitle: '9 Questions to Ask Before Hiring a Restaurant Web Designer',
    metaDescription: 'Hiring a restaurant web designer? Ask these nine questions first, about price, who owns the domain, menu changes, languages and Google.',
    focusKeyword: 'restaurant web designer',
    excerpt: 'Most bad website experiences in hospitality come from questions nobody asked at the start. Here are the nine that matter, and the answers you want to hear.',
    publishAt: '2026-12-21T09:40:00.000Z',
    updatedAt: '2026-12-21T09:40:00.000Z',
    body: `
<p>Choosing your restaurant web designer is a bigger decision than choosing the design. A good-looking site that you can’t update, that you don’t own, or that Google can’t find will cost you more than it saved. Ask these nine questions before you sign anything.</p>

<h2>1. Is the price fixed, and what exactly does it include?</h2>
<p>You want a fixed price in writing, with the number of pages, languages and features listed. “From 500 €” or an hourly rate with no estimate leaves you exposed. Also ask whether the price includes IVA.</p>

<h2>2. Can I see the design before I pay most of it?</h2>
<p>A designer confident in their work will show you something early: a demo, a draft homepage, or at least clear examples built for similar places. Paying in full for something you have never seen is a risk you don’t need to take.</p>

<h2>3. Who owns the domain and the website?</h2>
<p>The domain should be registered in your name or your business’s name. If you part ways, you should be able to take the domain and the content with you. Get this in writing.</p>

<h2>4. How do changes to the menu and hours work?</h2>
<p>This is the question most owners forget, and the one that matters most a year later. Can you change things yourself? Is there a monthly plan that includes small changes? How fast are they made? A menu that is wrong for a week costs you guests.</p>

<h2>5. What are the running costs after launch?</h2>
<p>Hosting, domain renewal, security updates and backups all cost something. Ask for a yearly total, so there are no surprises. Our guide on <a href="/blog/restaurant-website-cost">what a restaurant website costs</a> has typical figures.</p>

<h2>6. Will it be in Spanish and English, done properly?</h2>
<p>A translation widget bolted on top is not the same as real versions of each page. Proper versions read better, and Google can show the right language to the right guest.</p>

<h2>7. How will people book or contact us?</h2>
<p>Ask how bookings connect: your existing booking system, a form, WhatsApp, or a phone button. The answer should be specific to how you work, not a generic contact page.</p>

<h2>8. What happens with Google?</h2>
<p>Ask whether they will set up or tidy your <a href="/blog/restaurant-on-google-maps">Google Business Profile</a>, make sure the site loads fast on a phone, and use the right structure so Google understands your menu, hours and location. For local businesses, this is where many new guests come from.</p>

<h2>9. Can I see sites you’ve built for places like mine?</h2>
<p>A restaurant, a cocktail bar and a coffee shop need different things. Look for examples in hospitality, open them on your phone, and check how quickly they load and how easy they are to book from.</p>

<h2>Choosing a restaurant web designer: the short version</h2>
<ul>
<li>Fixed price in writing, IVA stated</li>
<li>See the design before paying most of it</li>
<li>Domain in your name</li>
<li>A clear plan for menu and hours changes</li>
<li>Yearly running costs stated upfront</li>
<li>Real Spanish and English versions</li>
<li>Booking set up the way you actually work</li>
<li>Google Business Profile and mobile speed included</li>
<li>Relevant examples you can test on your phone</li>
</ul>
<p>We answer all nine before you spend a cent: our prices are fixed and published, and you can get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? You don’t pay.</p>
`,
    faqs: [
      { q: 'What should I ask a web designer before hiring them for my restaurant?', a: 'Ask for a fixed price in writing, whether you can see the design before paying, who owns the domain, how menu and hours changes work, the yearly running costs, how languages and bookings are handled, what they do for Google, and for examples from similar places.' },
      { q: 'Should I pay a web designer upfront?', a: 'A deposit is normal, but avoid paying most of the price before you have seen the design. Many studios show a draft or demo first.' },
      { q: 'Who should own my restaurant’s domain?', a: 'You or your business. Make sure the domain is registered in your name so you can take it with you if you change provider.' },
    ],
  },
  {
    ...base,
    id: 'seed-hiring-web-designer-es',
    locale: 'es',
    slug: 'diseno-web-para-restaurantes',
    title: '9 preguntas antes de contratar el diseño web de tu restaurante',
    metaTitle: 'Diseño web para restaurantes: 9 preguntas antes de contratar',
    metaDescription: 'Antes de contratar el diseño web para restaurantes, bares o cafeterías, haz estas nueve preguntas sobre precio, dominio, cambios, idiomas y Google.',
    focusKeyword: 'diseño web para restaurantes',
    excerpt: 'Casi todas las malas experiencias con webs en hostelería vienen de preguntas que nadie hizo al principio. Estas son las nueve que importan, y las respuestas que quieres oír.',
    publishAt: '2026-12-21T09:45:00.000Z',
    updatedAt: '2026-12-21T09:45:00.000Z',
    body: `
<p>Si buscas diseño web para restaurantes, elegir quién hace tu web es una decisión más importante que elegir el diseño. Una web bonita que no puedes actualizar, que no es tuya o que Google no encuentra te cuesta más de lo que te ahorró. Haz estas nueve preguntas antes de firmar nada.</p>

<h2>1. ¿El precio es cerrado y qué incluye exactamente?</h2>
<p>Quieres un precio cerrado por escrito, con el número de páginas, idiomas y funciones. Un “desde 500 €” o una tarifa por hora sin estimación te deja expuesto. Pregunta también si el precio incluye IVA.</p>

<h2>2. ¿Puedo ver el diseño antes de pagar la mayor parte?</h2>
<p>Quien confía en su trabajo te enseña algo pronto: una demo, un borrador de la página de inicio o, como mínimo, ejemplos claros hechos para locales parecidos. Pagarlo todo por algo que nunca has visto es un riesgo innecesario.</p>

<h2>3. ¿De quién es el dominio y la web?</h2>
<p>El dominio debe estar a tu nombre o al de tu negocio. Si dejáis de trabajar juntos, tienes que poder llevarte el dominio y los contenidos. Pídelo por escrito.</p>

<h2>4. ¿Cómo se hacen los cambios de carta y horario?</h2>
<p>Es la pregunta que casi todos olvidan y la que más importa al cabo de un año. ¿Puedes cambiar cosas tú? ¿Hay una cuota mensual que incluya pequeños cambios? ¿Cuánto tardan? Una carta equivocada durante una semana te cuesta clientes.</p>

<h2>5. ¿Cuánto cuesta mantenerla después?</h2>
<p>Alojamiento, renovación del dominio, actualizaciones de seguridad y copias de seguridad cuestan algo. Pide un total anual para que no haya sorpresas. En nuestra guía sobre <a href="/es/blog/cuanto-cuesta-pagina-web-restaurante">cuánto cuesta una página web para un restaurante</a> tienes cifras habituales.</p>

<h2>6. ¿Estará en español y en inglés, bien hecha?</h2>
<p>Un traductor automático pegado encima no es lo mismo que versiones reales de cada página. Las versiones de verdad se leen mejor y Google puede mostrar el idioma adecuado a cada cliente.</p>

<h2>7. ¿Cómo nos reservarán o contactarán?</h2>
<p>Pregunta cómo se conectan las reservas: tu sistema actual, un formulario, WhatsApp o un botón de llamada. La respuesta debe ajustarse a cómo trabajas, no ser una página de contacto genérica.</p>

<h2>8. ¿Qué pasa con Google?</h2>
<p>Pregunta si configurarán o pondrán al día tu <a href="/es/blog/aparecer-en-google-maps">ficha de Google Business</a>, si la web cargará rápido en el móvil y si usarán la estructura adecuada para que Google entienda tu carta, horario y ubicación. En un negocio local, de ahí llegan muchos clientes nuevos.</p>

<h2>9. ¿Puedo ver webs que hayáis hecho para locales como el mío?</h2>
<p>Un restaurante, una coctelería y una cafetería necesitan cosas distintas. Busca ejemplos de hostelería, ábrelos en el móvil y comprueba lo rápido que cargan y lo fácil que es reservar.</p>

<h2>Diseño web para restaurantes: en resumen</h2>
<ul>
<li>Precio cerrado por escrito, con el IVA indicado</li>
<li>Ver el diseño antes de pagar la mayor parte</li>
<li>Dominio a tu nombre</li>
<li>Un plan claro para cambios de carta y horario</li>
<li>Costes anuales indicados desde el principio</li>
<li>Versiones reales en español e inglés</li>
<li>Reservas configuradas como trabajas de verdad</li>
<li>Ficha de Google Business y velocidad en el móvil incluidas</li>
<li>Ejemplos relevantes que puedas probar en el móvil</li>
</ul>
<p>Respondemos a las nueve antes de que gastes un euro: nuestros precios son cerrados y públicos, y puedes pedir una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Qué debo preguntar antes de contratar la web de mi restaurante?', a: 'Pide un precio cerrado por escrito, pregunta si verás el diseño antes de pagar, de quién será el dominio, cómo se hacen los cambios de carta y horario, cuánto cuesta al año, cómo se gestionan idiomas y reservas, qué harán con Google, y pide ejemplos de locales parecidos.' },
      { q: '¿Hay que pagar la web por adelantado?', a: 'Una señal es normal, pero evita pagar la mayor parte antes de haber visto el diseño. Muchos estudios enseñan antes un borrador o una demo.' },
      { q: '¿A nombre de quién debe estar el dominio de mi restaurante?', a: 'Al tuyo o al de tu negocio. Asegúrate de que el dominio está registrado a tu nombre para poder llevártelo si cambias de proveedor.' },
    ],
  },
]
