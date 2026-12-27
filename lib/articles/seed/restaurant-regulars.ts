import type { Article } from '../types'

const group = 'restaurant-regulars'
const base = { group, sector: 'general' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const restaurantRegulars: Article[] = [
  {
    ...base,
    id: 'seed-restaurant-regulars-en',
    locale: 'en',
    slug: 'turn-guests-into-restaurant-regulars',
    title: 'How to turn first-time guests into restaurant regulars',
    metaTitle: 'How to Turn First-Time Guests Into Restaurant Regulars',
    metaDescription: 'How to turn first-time guests into restaurant regulars: what to do at the table, how to stay in touch without being annoying, and a loyalty card that works.',
    focusKeyword: 'restaurant regulars',
    excerpt: 'They loved the food, said they’d be back, and you never saw them again. Most of the time they simply forgot. Here’s how to help them remember.',
    publishAt: '2027-01-11T09:10:00.000Z',
    updatedAt: '2027-01-11T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> to turn first-time guests into restaurant regulars, make them feel recognised, give them a specific reason to return, and find a polite way to stay in touch. Start with the second visit. Someone who has come twice already knows where to park, what to order and that you’ll be pleased to see them.</p>

<h2>Why happy guests don’t come back</h2>
<p>You probably think of the guests who complained. The larger group said “lovely, thank you”, paid and disappeared. They weren’t unhappy. They have dozens of other places to choose from, and a month later they couldn’t remember your name.</p>
<p>You can do something about that without an app or a marketing budget.</p>

<h2>During the meal</h2>
<h3>Ask if it’s their first time</h3>
<p>“Have you been here before?” takes three seconds. If they say no, tell them what the house is known for. If they say yes, thank them for coming back. Teach everyone on the floor to ask it.</p>
<h3>Learn one thing about them</h3>
<p>A name, a favourite wine, the table by the window, a nut allergy. Write it next to the booking or in a notebook by the till. Next time, somebody can say “the same white as last time?” Few chains can compete with that. Note only what helps you serve them, and keep the notebook out of sight.</p>
<h3>Fix problems before they leave</h3>
<p>Ask how everything is while there is still food on the plate and you can still change it. A guest whose cold dish you replaced with a smile may trust you more than one who had no problem.</p>

<h2>At the end of the meal</h2>
<p>This is the moment most restaurants waste. They bring the bill and say goodbye. Try giving the guest a reason to come back that has a date on it:</p>
<ul>
<li>“On Thursdays we make cocido. If you liked the stew, you’ll like that.”</li>
<li>“The new menu starts in March. Shall I save you a table?”</li>
<li>A card with the bill: a coffee and dessert on the next visit, valid for six weeks</li>
</ul>
<p>“See you soon” is polite. “Come on Thursday for the cocido” is an invitation.</p>

<h2>Stay in touch without being annoying</h2>
<p>Ask guests if they would like to hear from you by WhatsApp or email when you have something new. Many regulars will say yes. Some rules:</p>
<ul>
<li><strong>Ask first.</strong> In Spain and the rest of the EU you need permission to send people advertising. A phone number given for a booking is for that booking.</li>
<li><strong>Write rarely.</strong> Once or twice a month is plenty.</li>
<li><strong>Have something to say.</strong> A new dish, a special night, a free table on a rainy Tuesday.</li>
<li><strong>Make it easy to stop.</strong> “Reply STOP and we won’t write again” keeps things friendly.</li>
</ul>
<p>An example: “Hi Ana, the first artichokes are here and we’re cooking them this week. Shall I keep you a table on Wednesday?” It sounds like a person because a person wrote it.</p>

<h2>Do loyalty cards create restaurant regulars?</h2>
<p>They work well where people come often and spend little: coffee, breakfast, menú del día. A paper card with a stamp is enough. Keep it short, because a free coffee after eight visits feels possible and one after twenty doesn’t.</p>
<p>In a restaurant where guests come every two months, a stamp card gets lost in a drawer. There, a surprise does more: a dessert on their fifth visit, or a glass of something you want them to try. You don’t need to announce it.</p>

<h2>Reward the people who bring people</h2>
<p>Your regulars recommend you already. Notice when they do. If a new table says “Carlos sent us”, tell Carlos and pour him a drink next time. He will send more. You can also ask regulars for a Google review, since they know what to say. See <a href="/blog/more-google-reviews-restaurant">how to get more Google reviews</a>.</p>

<h2>How to know if it’s working</h2>
<p>For one week each month, count two things: how many tables are on their first visit, and how many have been before. Write both down. If you ask at the door, it costs you nothing.</p>
<ul>
<li>Nearly everyone is new: you are good at attracting people and need to work on the goodbye.</li>
<li>Nearly everyone is a regular: you are loved, and you need new faces. Read <a href="/blog/get-more-customers-restaurant">how to get more customers</a>.</li>
</ul>
<p>In a tourist area, most guests will go home whatever you do. Put your effort into the people who live nearby all year. They keep you open in November, as we explain in our guide to the <a href="/blog/restaurant-low-season">low season</a>.</p>

<h2>Start this week</h2>
<ol>
<li>Teach the team to ask “Have you been here before?”</li>
<li>Choose one dish or day to mention when you bring the bill</li>
<li>Put a notebook by the till for names and preferences</li>
</ol>
<p>When guests do remember you, they will look you up to check the hours and book. Make sure they find something good. Get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'How do I get customers to come back to my restaurant?', a: 'Recognise them, fix problems before they leave, and mention a specific reason to return when you bring the bill, such as a dish you only cook on Thursdays.' },
      { q: 'Are loyalty cards worth it for a restaurant?', a: 'They suit places people visit often, such as cafés and menú del día restaurants. If guests come every couple of months, an unannounced extra usually does more.' },
      { q: 'Can I send WhatsApp messages to my customers?', a: 'You need their permission to send advertising. Ask when they visit or book, write rarely, and give them a simple way to stop.' },
    ],
  },
  {
    ...base,
    id: 'seed-restaurant-regulars-es',
    locale: 'es',
    slug: 'que-tus-clientes-vuelvan-restaurante',
    title: 'Cómo conseguir que tus clientes vuelvan a tu restaurante',
    metaTitle: 'Cómo conseguir que tus clientes vuelvan al restaurante',
    metaDescription: 'Cómo conseguir que tus clientes vuelvan: qué hacer en la mesa, cómo seguir en contacto sin ser pesado y cuándo funciona una tarjeta de fidelización.',
    focusKeyword: 'que tus clientes vuelvan',
    excerpt: 'Les encantó la comida, dijeron que volverían y no los has visto más. Casi siempre es que se olvidaron. Así puedes ayudarles a acordarse de ti.',
    publishAt: '2027-01-11T09:15:00.000Z',
    updatedAt: '2027-01-11T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> para conseguir que tus clientes vuelvan, haz que se sientan reconocidos, dales un motivo concreto para regresar y busca una forma educada de seguir en contacto. Empieza por la segunda visita. Quien ha venido dos veces ya sabe dónde aparcar, qué pedir y que te alegras de verle.</p>

<h2>Por qué no vuelve un cliente contento</h2>
<p>Seguramente te acuerdas de quienes se quejaron. Hay un grupo mucho mayor que dijo “todo muy bueno, gracias”, pagó y desapareció. No estaba descontento. Tiene decenas de sitios donde elegir y al cabo de un mes ya no recordaba tu nombre.</p>
<p>Eso lo puedes cambiar sin una app y sin presupuesto de marketing.</p>

<h2>Durante la comida</h2>
<h3>Pregunta si es su primera vez</h3>
<p>“¿Habíais venido antes?” son tres segundos. Si dicen que no, cuéntales por qué se conoce la casa. Si dicen que sí, dales las gracias por volver. Que lo pregunte todo el equipo de sala.</p>
<h3>Aprende una cosa de ellos</h3>
<p>Un nombre, el vino que les gusta, la mesa de la ventana, una alergia a los frutos secos. Apúntalo junto a la reserva o en una libreta al lado de la caja. La próxima vez alguien podrá decir “¿el mismo blanco del otro día?”. Pocas cadenas compiten con eso. Apunta solo lo que te ayude a atenderles y guarda la libreta donde no se vea.</p>
<h3>Arregla los fallos antes de que se vayan</h3>
<p>Pregunta qué tal cuando todavía hay comida en el plato y puedes cambiarla. Un cliente al que le cambiaste un plato frío con una sonrisa puede confiar más en ti que otro que no tuvo ningún problema.</p>

<h2>Al final de la comida</h2>
<p>Este es el momento que más se desaprovecha. Llega la cuenta y adiós. Prueba a darles un motivo para volver que tenga fecha:</p>
<ul>
<li>“Los jueves hacemos cocido. Si os ha gustado el guiso, ese os va a encantar”.</li>
<li>“En marzo estrenamos carta. ¿Os guardo una mesa?”</li>
<li>Una tarjeta con la cuenta: café y postre en la próxima visita, válida seis semanas</li>
</ul>
<p>“Hasta pronto” es educado. “Venid el jueves, que hay cocido” es una invitación.</p>

<h2>Sigue en contacto sin ser pesado</h2>
<p>Pregunta si quieren que les avises por WhatsApp o por correo cuando haya algo nuevo. Muchos clientes habituales dirán que sí. Unas normas básicas:</p>
<ul>
<li><strong>Pide permiso.</strong> En España y en el resto de la UE lo necesitas para enviar publicidad. El teléfono que te dan para reservar es para esa reserva.</li>
<li><strong>Escribe poco.</strong> Una o dos veces al mes sobra.</li>
<li><strong>Ten algo que contar.</strong> Un plato nuevo, una noche especial, una mesa libre un martes de lluvia.</li>
<li><strong>Que darse de baja sea fácil.</strong> “Responde BAJA y no te escribimos más” evita malos rollos.</li>
</ul>
<p>Un ejemplo: “Hola, Ana. Han llegado las primeras alcachofas y esta semana las hacemos a la brasa. ¿Te guardo mesa el miércoles?”. Suena a persona porque lo ha escrito una persona.</p>

<h2>¿Sirve una tarjeta de sellos para que tus clientes vuelvan?</h2>
<p>Funciona donde se va a menudo y se gasta poco: café, desayunos, menú del día. Basta una tarjeta de cartón con sellos. Que sea corta, porque un café gratis a las ocho visitas parece posible y a las veinte no.</p>
<p>En un restaurante al que se va cada dos meses, la tarjeta acaba en un cajón. Ahí hace más una sorpresa: un postre en la quinta visita o una copa de algo que quieras que prueben. No hace falta anunciarlo.</p>

<h2>Cuida a quien te trae gente</h2>
<p>Tus clientes de siempre ya te recomiendan. Que se note que te das cuenta. Si una mesa nueva dice “venimos de parte de Carlos”, cuéntaselo a Carlos e invítale a algo la próxima vez. Mandará a más. También puedes pedirles una reseña, porque saben qué contar. Mira <a href="/es/blog/mas-resenas-en-google-restaurante">cómo conseguir más reseñas en Google</a>.</p>

<h2>Cómo saber si funciona</h2>
<p>Una semana al mes, cuenta dos cosas: cuántas mesas vienen por primera vez y cuántas ya habían venido. Apunta las dos. Si lo preguntas en la puerta, no te cuesta nada.</p>
<ul>
<li>Casi todos son nuevos: atraes bien a la gente y te falta cuidar la despedida.</li>
<li>Casi todos son habituales: te quieren y necesitas caras nuevas. Lee <a href="/es/blog/conseguir-mas-clientes-restaurante">cómo conseguir más clientes</a>.</li>
</ul>
<p>En una zona turística, la mayoría volverá a su país hagas lo que hagas. Dedica el esfuerzo a quienes viven cerca todo el año. Son los que te mantienen abierto en noviembre, como contamos en la guía de la <a href="/es/blog/restaurante-en-temporada-baja">temporada baja</a>.</p>

<h2>Empieza esta semana</h2>
<ol>
<li>Enseña al equipo a preguntar “¿habíais venido antes?”</li>
<li>Elige un plato o un día para mencionar al llevar la cuenta</li>
<li>Pon una libreta junto a la caja para nombres y preferencias</li>
</ol>
<p>Cuando se acuerden de ti, te buscarán para ver el horario y reservar. Que encuentren algo a la altura. Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Cómo consigo que los clientes vuelvan a mi restaurante?', a: 'Reconócelos, arregla los fallos antes de que se vayan y menciona un motivo concreto para volver cuando lleves la cuenta, como un plato que solo haces los jueves.' },
      { q: '¿Merece la pena una tarjeta de fidelización en un restaurante?', a: 'Encaja en sitios a los que se va a menudo, como cafeterías y restaurantes de menú del día. Si el cliente viene cada dos meses, un detalle por sorpresa suele hacer más.' },
      { q: '¿Puedo enviar WhatsApp a mis clientes?', a: 'Necesitas su permiso para enviar publicidad. Pídelo cuando vengan o reserven, escribe poco y dales una forma sencilla de darse de baja.' },
    ],
  },
]
