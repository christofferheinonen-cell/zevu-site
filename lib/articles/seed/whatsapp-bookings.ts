import type { Article } from '../types'

const group = 'whatsapp-bookings'
const base = { group, sector: 'restaurants' as const, coverImage: '', coverAlt: '', status: 'published' as const, author: 'Zevu' }

export const whatsappBookings: Article[] = [
  {
    ...base,
    id: 'seed-whatsapp-bookings-en',
    locale: 'en',
    slug: 'bookings-by-whatsapp-restaurant',
    title: 'How to take restaurant bookings by WhatsApp without the chaos',
    metaTitle: 'Restaurant Bookings by WhatsApp Without the Chaos',
    metaDescription: 'How to take restaurant bookings by WhatsApp: a separate number, five messages to copy, one place to write every table down, and when to use something else.',
    focusKeyword: 'bookings by WhatsApp',
    excerpt: 'Guests love booking by message. Then a booking gets lost between a supplier and your cousin’s birthday photos. Here’s a simple way to keep it under control.',
    publishAt: '2027-01-13T09:10:00.000Z',
    updatedAt: '2027-01-13T09:10:00.000Z',
    body: `
<p><strong>Short answer:</strong> you can take bookings by WhatsApp without losing any if you follow three rules. Use a number that belongs to the restaurant, answer with saved messages that ask for everything at once, and write every booking in the same place as the ones you take by phone. The free WhatsApp Business app is enough for most small restaurants.</p>

<h2>Why guests like it</h2>
<p>They can write at midnight, from the office or in a language they speak badly. Nobody has to shout over the noise of your kitchen. And you both have the date and time in writing, which ends the “but I said nine” conversation.</p>

<h2>Set it up once</h2>
<h3>Use the restaurant’s own number</h3>
<p>Don’t give guests your personal number. You’ll get messages on your day off, and when you’re ill nobody else can see them. Use a separate mobile that stays in the restaurant. Whoever is on shift looks after it.</p>
<h3>Install WhatsApp Business</h3>
<p>It’s a free app, separate from the normal WhatsApp, and it works almost the same way. Fill in the name, address, opening hours, a photo and a link to your menu. Guests see all of that when they open the chat.</p>
<h3>Turn on the automatic replies</h3>
<p>You’ll find a greeting message for people who write for the first time, an away message for when you’re closed, and quick replies, which are texts you save and send with a couple of taps.</p>

<h2>Five messages to copy</h2>
<p>Change them so they sound like you.</p>
<ul>
<li><strong>Greeting:</strong> “Hi, thanks for writing to [restaurant]! To book, tell us the day, the time, how many you are, a name, and any allergies. We’ll confirm as soon as we can.”</li>
<li><strong>Closed:</strong> “We’re closed right now. We’ll reply from 12:00. Your table isn’t booked until we confirm it.”</li>
<li><strong>Confirmed:</strong> “All set, [name]! Table for [number] on [day] at [time]. If your plans change, just tell us here.”</li>
<li><strong>Full:</strong> “We’re full at that time. We have a table at [time] or on [day]. Would either suit you?”</li>
<li><strong>Reminder:</strong> “Hi [name], we’re expecting you tomorrow at [time]. Reply YES to confirm or let us know if you can’t come.”</li>
</ul>
<p>The line “your table isn’t booked until we confirm it” will save you an argument on a Saturday.</p>

<h2>Bookings by WhatsApp need one single diary</h2>
<p>This is where things go wrong. One table is written in a chat, another on paper and a third is in the head of the waiter who answered the phone. Choose one place, whether that’s a paper diary, a spreadsheet or a booking system, and follow this order:</p>
<ol>
<li>Read the message</li>
<li>Check the diary</li>
<li>Write the booking down</li>
<li>Send the confirmation</li>
</ol>
<p>Always write before you confirm. If the phone rings between the two, the table is already safe.</p>
<p>You can also use the app’s labels, for example “Pending”, “Confirmed” and “Group”. A quick look then shows who is still waiting for an answer.</p>

<h2>Decide who answers, and when</h2>
<p>Nobody can answer messages at two o’clock with forty people in the dining room. Set fixed times, such as before lunch, between services and before dinner, and tell guests in the greeting. Put a name on the task each day. When it’s everybody’s job, messages sit there unread.</p>

<h2>Look after people’s details</h2>
<p>A guest who gives you a number to book has not agreed to receive your offers. Ask before you send any. And don’t put guests into a WhatsApp group, because everyone in it can see everyone else’s number.</p>

<h2>When WhatsApp stops being enough</h2>
<p>Messages work well up to a point. Think about an online booking system if:</p>
<ul>
<li>You spend more than an hour a day answering</li>
<li>You’ve given the same table to two people more than once</li>
<li>Guests ask for a time, wait an hour and book somewhere else</li>
<li>You work with two sittings, deposits or a waiting list</li>
</ul>
<p>With a system on your website, guests see free tables and book at any hour without waiting for you. You can keep WhatsApp for questions, groups and special requests. Before you sign up with a platform that charges for each guest, read <a href="/blog/restaurant-bookings-without-commission">how to get bookings without commission</a>.</p>

<h2>Make the button easy to find</h2>
<p>Put a WhatsApp button on your website that opens the chat with a message already written: “Hi, I’d like to book a table for…”. Add the same link to your Instagram profile. Keep a phone number too, since some of your guests prefer to call.</p>
<p>Then send yourself a booking from a friend’s phone, on a busy evening, and see how long the answer takes. If guests forget to turn up, our guide to <a href="/blog/reduce-restaurant-no-shows">reducing no-shows</a> will help.</p>
<p>Every website we build can have a WhatsApp or booking button. Get a <a href="/demo">free demo of your new website within 24 hours</a>. Don’t like it? Don’t pay.</p>
`,
    faqs: [
      { q: 'Can a restaurant take bookings by WhatsApp?', a: 'Yes. Use the restaurant’s own number with the free WhatsApp Business app, save a few standard replies, and write every booking in the same diary as your phone bookings.' },
      { q: 'Is WhatsApp Business free for restaurants?', a: 'The app itself is free and is enough for most small restaurants. Automated systems connected to WhatsApp by other companies usually cost money.' },
      { q: 'When should a restaurant use a booking system instead of WhatsApp?', a: 'When answering takes more than about an hour a day, tables get booked twice, or guests go elsewhere while they wait for a reply.' },
    ],
  },
  {
    ...base,
    id: 'seed-whatsapp-bookings-es',
    locale: 'es',
    slug: 'reservas-por-whatsapp-restaurante',
    title: 'Reservas por WhatsApp en tu restaurante sin volverte loco',
    metaTitle: 'Reservas por WhatsApp en tu restaurante sin líos',
    metaDescription: 'Cómo aceptar reservas por WhatsApp en tu restaurante: un número propio, cinco mensajes para copiar, una sola agenda y cuándo te conviene usar otra cosa.',
    focusKeyword: 'reservas por WhatsApp',
    excerpt: 'A los clientes les encanta reservar con un mensaje. Hasta que una reserva se pierde entre un proveedor y las fotos del cumpleaños de tu primo. Así se controla.',
    publishAt: '2027-01-13T09:15:00.000Z',
    updatedAt: '2027-01-13T09:15:00.000Z',
    body: `
<p><strong>Respuesta corta:</strong> puedes aceptar reservas por WhatsApp sin perder ninguna si sigues tres normas. Usa un número que sea del restaurante, contesta con mensajes guardados que pidan todos los datos de una vez y apunta cada reserva en el mismo sitio que las del teléfono. A la mayoría de restaurantes pequeños les basta la app gratuita WhatsApp Business.</p>

<h2>Por qué le gusta al cliente</h2>
<p>Puede escribir a medianoche, desde la oficina o en un idioma que habla regular. Nadie tiene que gritar por encima del ruido de la cocina. Y los dos tenéis el día y la hora por escrito, así que se acabó el “pero si yo dije a las nueve”.</p>

<h2>Prepáralo una vez</h2>
<h3>Usa un número del restaurante</h3>
<p>No des tu número personal. Te escribirán en tu día libre y, si te pones enfermo, nadie más verá los mensajes. Ten un móvil aparte que se quede en el local. Lo atiende quien esté de turno.</p>
<h3>Instala WhatsApp Business</h3>
<p>Es una app gratuita, distinta del WhatsApp normal, y se usa casi igual. Pon el nombre, la dirección, el horario, una foto y el enlace a la carta. El cliente ve todo eso al abrir el chat.</p>
<h3>Activa las respuestas automáticas</h3>
<p>Hay un mensaje de bienvenida para quien escribe por primera vez, otro de ausencia para cuando estás cerrado y las respuestas rápidas, que son textos que guardas y envías con un par de toques.</p>

<h2>Cinco mensajes para copiar</h2>
<p>Cámbialos para que suenen a ti.</p>
<ul>
<li><strong>Bienvenida:</strong> “¡Hola, gracias por escribir a [restaurante]! Para reservar, dinos día, hora, cuántos sois, un nombre y si hay alguna alergia. Te confirmamos en cuanto podamos”.</li>
<li><strong>Cerrado:</strong> “Ahora estamos cerrados. Contestamos a partir de las 12:00. La mesa no está reservada hasta que te la confirmemos”.</li>
<li><strong>Confirmada:</strong> “¡Listo, [nombre]! Mesa para [número] el [día] a las [hora]. Si cambian los planes, avísanos por aquí”.</li>
<li><strong>Completo:</strong> “A esa hora estamos completos. Tenemos mesa a las [hora] o el [día]. ¿Te va bien alguna?”</li>
<li><strong>Recordatorio:</strong> “Hola, [nombre]. Te esperamos mañana a las [hora]. Responde SÍ para confirmar o dinos si no puedes venir”.</li>
</ul>
<p>La frase “la mesa no está reservada hasta que te la confirmemos” te ahorrará una discusión un sábado.</p>

<h2>Las reservas por WhatsApp necesitan una sola agenda</h2>
<p>Aquí es donde se tuerce todo. Una mesa está en un chat, otra en un papel y la tercera en la cabeza del camarero que cogió el teléfono. Elige un solo sitio, ya sea una agenda de papel, una hoja de cálculo o un sistema de reservas, y sigue este orden:</p>
<ol>
<li>Lee el mensaje</li>
<li>Mira la agenda</li>
<li>Apunta la reserva</li>
<li>Envía la confirmación</li>
</ol>
<p>Apunta siempre antes de confirmar. Si suena el teléfono entre una cosa y otra, la mesa ya está a salvo.</p>
<p>También puedes usar las etiquetas de la app, por ejemplo “Pendiente”, “Confirmada” y “Grupo”. Con un vistazo sabrás quién sigue esperando respuesta.</p>

<h2>Decide quién contesta y cuándo</h2>
<p>Nadie puede responder mensajes a las dos y media con cuarenta personas en la sala. Pon horas fijas, como antes de comer, entre servicios y antes de cenar, y dilo en el mensaje de bienvenida. Que cada día haya un responsable con nombre. Cuando es tarea de todos, los mensajes se quedan sin leer.</p>

<h2>Cuida los datos de la gente</h2>
<p>Quien te da su teléfono para reservar no ha aceptado recibir tus ofertas. Pregúntale antes de enviarle ninguna. Y no metas a clientes en un grupo de WhatsApp, porque todos verían el número de los demás.</p>

<h2>Cuándo WhatsApp se queda corto</h2>
<p>Los mensajes funcionan hasta cierto punto. Plantéate un sistema de reservas online si:</p>
<ul>
<li>Pasas más de una hora al día contestando</li>
<li>Has dado la misma mesa a dos personas más de una vez</li>
<li>El cliente pregunta, espera una hora y reserva en otro sitio</li>
<li>Trabajas con dos turnos, señal o lista de espera</li>
</ul>
<p>Con un sistema en tu web, el cliente ve las mesas libres y reserva a cualquier hora sin esperarte. Puedes dejar WhatsApp para dudas, grupos y peticiones especiales. Antes de apuntarte a una plataforma que cobra por comensal, lee cómo conseguir <a href="/es/blog/reservas-sin-comision-restaurante">reservas sin comisión</a>.</p>

<h2>Que el botón se encuentre</h2>
<p>Pon en tu web un botón de WhatsApp que abra el chat con el mensaje ya escrito: “Hola, quiero reservar una mesa para…”. Añade el mismo enlace a tu perfil de Instagram. Mantén también el teléfono, porque algunos clientes prefieren llamar.</p>
<p>Después, haz una reserva desde el móvil de un amigo una noche de mucho lío y mira cuánto tardáis en contestar. Si el problema es que la gente no se presenta, te ayudará la guía para <a href="/es/blog/reducir-los-no-shows-restaurante">reducir los no-shows</a>.</p>
<p>Todas las webs que hacemos pueden llevar botón de WhatsApp o de reserva. Pide una <a href="/es/demo">demo gratis de tu nueva web en 24 horas</a>. ¿No te gusta? No pagas.</p>
`,
    faqs: [
      { q: '¿Puede un restaurante aceptar reservas por WhatsApp?', a: 'Sí. Usa un número del restaurante con la app gratuita WhatsApp Business, guarda unas cuantas respuestas y apunta cada reserva en la misma agenda que las del teléfono.' },
      { q: '¿WhatsApp Business es gratis para restaurantes?', a: 'La app es gratuita y basta para la mayoría de restaurantes pequeños. Los sistemas automáticos de otras empresas que se conectan a WhatsApp suelen ser de pago.' },
      { q: '¿Cuándo conviene un sistema de reservas en vez de WhatsApp?', a: 'Cuando contestar te lleva más de una hora al día, das la misma mesa dos veces o el cliente se va a otro sitio mientras espera respuesta.' },
    ],
  },
]
