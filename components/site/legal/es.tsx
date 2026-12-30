import Link from 'next/link'
import { WhatsAppLink } from '@/components/site/WhatsApp'
import { CONTACT_EMAIL, GA_MEASUREMENT_ID, OWNER, PHONE_DISPLAY } from '@/lib/seo'
import { CONSENT_KEY, CONSENT_MONTHS, legalPath } from '@/lib/content/legal'
import { CookieSettingsButton } from '@/components/site/CookieConsent'

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
const Wa = () => <WhatsAppLink>{PHONE_DISPLAY}</WhatsAppLink>
const gaCookie = `_ga_${GA_MEASUREMENT_ID.replace(/^G-/, '')}`

function Titular() {
  return (
    <ul>
      <li><strong>Titular:</strong> {OWNER.name}, empresario individual finlandés (toiminimi)</li>
      <li><strong>Nombre comercial:</strong> Zevu</li>
      <li><strong>Número de identificación empresarial finlandés (Y-tunnus), equivalente al NIF:</strong> {OWNER.businessId}</li>
      <li><strong>Domicilio:</strong> {OWNER.addressEs}</li>
      <li><strong>Correo electrónico:</strong> <Mail /></li>
      <li><strong>Teléfono / WhatsApp:</strong> <Wa /></li>
      <li><strong>Datos registrales:</strong> inscrito en el Registro Mercantil de Finlandia (Kaupparekisteri), llevado por la Oficina Finlandesa de Patentes y Registros (PRH), con el número {OWNER.businessId}</li>
      <li><strong>Sitio web:</strong> zevu.cc</li>
    </ul>
  )
}

export function LegalNoticeEs() {
  return (
    <>
      <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se facilitan los siguientes datos identificativos del titular de este sitio web.</p>

      <h2>1. Titular del sitio web</h2>
      <Titular />

      <h2>2. Objeto</h2>
      <p>zevu.cc da a conocer los servicios de diseño y desarrollo web que Zevu ofrece a restaurantes, bares, cafeterías y otros negocios, y permite solicitar una demo gratuita o enviar una consulta. El acceso y uso del sitio web implica la aceptación de este aviso legal. Los servicios contratados se rigen por la oferta o el contrato acordado con cada cliente.</p>

      <h2>3. Propiedad intelectual e industrial</h2>
      <p>El diseño, el código fuente, los textos, los gráficos, los logotipos y demás contenidos de este sitio web son titularidad de {OWNER.name} o se utilizan con autorización de sus titulares. Se permite su visualización y la difusión de enlaces al sitio. Queda prohibida su reproducción, distribución, comunicación pública o transformación, total o parcial, con fines comerciales, sin autorización previa y por escrito del titular.</p>
      <p>Los nombres y marcas de terceros que aparecen en el sitio pertenecen a sus respectivos titulares. Los conceptos de webs que se muestran son ejemplos de diseño.</p>

      <h2>4. Responsabilidad por los contenidos</h2>
      <p>Procuramos que la información del sitio sea correcta y esté actualizada, pero tiene carácter general y puede contener errores o quedar desfasada. Los precios y condiciones solo son vinculantes una vez confirmados en una oferta por escrito. El titular no se hace responsable de los daños derivados del uso del sitio web o de la información que contiene, salvo en los casos en que la ley no permita excluir dicha responsabilidad.</p>
      <p>Procuramos que el sitio esté disponible y sea seguro, pero no podemos garantizar un acceso ininterrumpido ni libre de errores, y podemos modificarlo o suspenderlo en cualquier momento.</p>

      <h2>5. Enlaces</h2>
      <p>El sitio contiene enlaces a sitios y servicios de terceros, como WhatsApp. El titular no controla dichos sitios ni responde de sus contenidos, disponibilidad o políticas de privacidad. La inclusión de un enlace no implica recomendación ni relación con el sitio enlazado. Si tienes conocimiento de un enlace a contenidos ilícitos, comunícanoslo en <Mail /> y lo retiraremos con diligencia, conforme al artículo 17 de la LSSI-CE.</p>

      <h2>6. Protección de datos y cookies</h2>
      <p>El tratamiento de datos personales se explica en la <Link href={legalPath('es', 'privacy')}>política de privacidad</Link>, y el uso de cookies en la <Link href={legalPath('es', 'cookies')}>política de cookies</Link>.</p>

      <h2>7. Legislación aplicable y jurisdicción</h2>
      <p>Este sitio web y el presente aviso legal se rigen por la legislación finlandesa. Las controversias se someterán a los juzgados y tribunales competentes de Finlandia. Si eres consumidor, lo anterior no te priva de la protección que te otorgan las normas imperativas del país en el que resides ni de tu derecho a acudir a sus tribunales.</p>
    </>
  )
}

export function PrivacyEs() {
  return (
    <>
      <p>Esta política explica cómo tratamos los datos personales cuando visitas zevu.cc, solicitas una vista previa gratuita de tu web (demo), nos envías una consulta o te conviertes en cliente. Se facilita en cumplimiento del artículo 13 del Reglamento (UE) 2016/679, General de Protección de Datos (RGPD), y de la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).</p>

      <h2>1. Responsable del tratamiento</h2>
      <Titular />
      <p>No hemos designado un delegado de protección de datos, al no ser obligatorio para una actividad de nuestro tamaño. Para cualquier cuestión sobre tus datos, escríbenos a <Mail />.</p>

      <h2>2. Qué datos tratamos</h2>
      <h3>Formularios de demo y de contacto</h3>
      <p>Cuando rellenas un formulario en la página de inicio, en las páginas por sector (restaurantes, bares, cafeterías y otros negocios), en la página de la demo o en la de contacto, en español o en inglés, recibimos:</p>
      <ul>
        <li>tipo de negocio (restaurante, bar, cafetería u otro)</li>
        <li>tu nombre (no se pide en la página de la demo)</li>
        <li>nombre del negocio</li>
        <li>correo electrónico y teléfono / WhatsApp (en la página de la demo, solo el que elijas darnos; en los demás formularios el teléfono es opcional)</li>
        <li>un enlace a tu web, Instagram o ficha de Google Maps (en la página de la demo puedes escribir tu localidad en su lugar o dejarlo vacío; obligatorio en los formularios de la página de inicio y de las páginas por sector; opcional en el de contacto)</li>
        <li>tu mensaje (opcional, no se pide en la página de la demo)</li>
        <li>la página desde la que envías el formulario y, si vienes de la sección de precios, el paquete elegido</li>
        <li>si llegaste desde uno de nuestros anuncios u otro enlace que hayamos etiquetado, la etiqueta de ese enlace: dónde estaba publicado, la campaña y el nombre del anuncio. La usamos para saber qué anuncios funcionan. Es la misma para todas las personas que pulsan ese enlace y no la guardamos en tu dispositivo</li>
        <li>la marca de la casilla de la política de privacidad</li>
      </ul>
      <p>Los campos marcados como obligatorios son necesarios para preparar tu demo o responderte. Si no los facilitas, no podremos hacerlo.</p>
      <h3>Información pública de tu negocio</h3>
      <p>Para preparar tu demo utilizamos la información pública disponible en el enlace que nos envías, o que encontramos por el nombre y la localidad de tu negocio, como el nombre del local, la carta, el horario y las fotos.</p>
      <h3>Clientes</h3>
      <p>Si contratas nuestros servicios, tratamos además los datos necesarios para prestarlos y facturarlos: datos de contacto y de facturación, los contenidos que nos envías para tu web y nuestras comunicaciones.</p>
      <h3>Datos técnicos</h3>
      <p>Como en cualquier web, nuestro proveedor de alojamiento recibe tu dirección IP, los datos de tu navegador y las páginas que solicitas, para servir el sitio y protegerlo frente a abusos. Al enviar un formulario se guarda durante 10 minutos un resumen irreversible (hash) de tu dirección IP para limitar los envíos repetidos. Solo si lo consientes, Google Analytics, Google Ads y el píxel de Meta recogen información sobre tu visita (consulta la <Link href={legalPath('es', 'cookies')}>política de cookies</Link>). Si aceptas las cookies de publicidad, Google Ads recibe el clic en nuestro anuncio que te trajo aquí, las páginas que visitas, tu dirección IP, los datos de tu navegador, los identificadores de sus cookies y el hecho de que se ha enviado una solicitud de demo o se ha pulsado un enlace de WhatsApp. Meta recibe las páginas que visitas, tu dirección IP, los datos de tu navegador, los identificadores de sus cookies y el hecho de que se ha enviado una solicitud de demo o se ha pulsado un enlace de WhatsApp. No enviamos a Google Ads ni a Meta nada de lo que escribes en nuestros formularios.</p>
      <h3>WhatsApp y correo electrónico</h3>
      <p>Si nos escribes por correo electrónico o por WhatsApp, recibimos tus datos de contacto y lo que nos envíes.</p>

      <h2>3. Finalidades y base jurídica</h2>
      <div className="zv-table">
        <table>
          <thead><tr><th>Finalidad</th><th>Base jurídica (RGPD)</th></tr></thead>
          <tbody>
            <tr><td>Preparar la demo gratuita que solicitas</td><td>Aplicación de medidas precontractuales a petición del interesado (art. 6.1.b)</td></tr>
            <tr><td>Responder a consultas sobre nuestros servicios y enviarte una oferta</td><td>Aplicación de medidas precontractuales a petición del interesado (art. 6.1.b); para consultas generales que no versen sobre nuestros servicios, nuestro interés legítimo en atender a quien se dirige a nosotros (art. 6.1.f)</td></tr>
            <tr><td>Prestar y facturar los servicios contratados</td><td>Ejecución del contrato (art. 6.1.b)</td></tr>
            <tr><td>Llevar la contabilidad y conservar las facturas</td><td>Cumplimiento de obligaciones legales, en particular la normativa contable y tributaria finlandesa (art. 6.1.c)</td></tr>
            <tr><td>Mantener la seguridad del sitio, evitar el spam y el abuso de los formularios, y defendernos frente a reclamaciones</td><td>Interés legítimo en proteger el sitio web y nuestra actividad (art. 6.1.f)</td></tr>
            <tr><td>Saber qué anuncios nuestros generan consultas, a partir de la etiqueta del enlace desde el que llegaste</td><td>Interés legítimo en conocer qué anuncios funcionan (art. 6.1.f)</td></tr>
            <tr><td>Medir las visitas con Google Analytics</td><td>Tu consentimiento (art. 6.1.a), que puedes retirar en cualquier momento</td></tr>
            <tr><td>Medir y mejorar nuestros anuncios de Google</td><td>Tu consentimiento (art. 6.1.a), que puedes retirar en cualquier momento</td></tr>
            <tr><td>Medir y mejorar nuestros anuncios en Facebook e Instagram con el píxel de Meta</td><td>Tu consentimiento (art. 6.1.a), que puedes retirar en cualquier momento</td></tr>
          </tbody>
        </table>
      </div>
      <p>Cuando nos basamos en el interés legítimo, lo hemos ponderado con tus derechos y limitamos el tratamiento a lo necesario. Puedes oponerte en cualquier momento (apartado 7).</p>
      <p>No enviamos boletines ni comunicaciones comerciales, y no vendemos tus datos.</p>

      <h2>4. Destinatarios</h2>
      <p>Trabajamos con los siguientes proveedores, que tratan los datos por cuenta nuestra como encargados del tratamiento, siguiendo nuestras instrucciones y en virtud de un contrato de encargo del tratamiento (art. 28 RGPD):</p>
      <ul>
        <li><strong>Vercel Inc.</strong> (EE. UU.): alojamiento web y distribución de contenidos. Trata los datos técnicos de cada visita y los datos de los formularios que pasan por el sitio.</li>
        <li><strong>Upstash, Inc.</strong> (EE. UU.): base de datos donde se guardan los formularios recibidos y los resúmenes temporales de direcciones IP. La base de datos está alojada en la Unión Europea.</li>
        <li><strong>Resend</strong> (EE. UU.): nos envía por correo electrónico el aviso de cada formulario, con su contenido.</li>
        <li><strong>Google Ireland Limited</strong> y <strong>Google LLC</strong> (EE. UU.): Google Analytics, solo si aceptas las cookies de estadística.</li>
        <li><strong>Google Ireland Limited</strong> (Google Workspace, Gmail): buzón de correo de hey@zevu.cc y de los avisos de los formularios. Contiene los correos que nos envías y el aviso de cada formulario.</li>
        <li><strong>Stripe Payments Europe, Limited</strong> (Irlanda) y <strong>Stripe, LLC</strong> (EE. UU.): facturación y cobros a clientes. Para algunas finalidades, como la prevención del fraude y el cumplimiento de sus propias obligaciones legales, Stripe actúa como responsable independiente conforme a <a href="https://stripe.com/es/privacy" target="_blank" rel="noreferrer">su propia política de privacidad</a>.</li>
      </ul>
      <p>Si aceptas las cookies de publicidad, <strong>Google Ireland Limited</strong> (Gordon House, Barrow Street, Dublín 4, Irlanda) y <strong>Google LLC</strong> (EE. UU.) reciben también datos para Google Ads, para medir y mejorar nuestros anuncios en Google. En este caso Google no actúa como encargado del tratamiento. Según sus <a href="https://business.safety.google/adscontrollerterms/" target="_blank" rel="noreferrer">condiciones de protección de datos para Google Ads</a>, Google y nosotros somos responsables independientes: cada uno decide sobre su propio uso de los datos y responde de él. La <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noreferrer">política de privacidad de Google</a> explica qué hace con los datos y cómo ejercer tus derechos ante Google.</p>
      <p>Si aceptas las cookies de publicidad, el píxel de Meta recoge datos de tu visita y los envía a <strong>Meta Platforms Ireland Limited</strong> (Merrion Road, Dublín 4, D04 X2K5, Irlanda), para medir y mejorar nuestros anuncios. En este caso Meta no actúa como encargado del tratamiento:</p>
      <ul>
        <li><strong>Recogida de los datos y envío a Meta:</strong> Meta y nosotros somos corresponsables del tratamiento (art. 26 RGPD). Según <a href="https://www.facebook.com/legal/controller_addendum" target="_blank" rel="noreferrer">nuestro acuerdo con Meta</a>, nosotros te informamos y Meta atiende las solicitudes sobre los datos que almacena. También somos nosotros quienes te pedimos el consentimiento. Puedes ejercer tus derechos ante cualquiera de los dos.</li>
        <li><strong>Lo que Meta hace después con los datos:</strong> Meta es responsable independiente y los utiliza para sus propias finalidades, incluida la personalización de anuncios. La <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noreferrer">política de privacidad de Meta</a> lo explica, junto con sus bases jurídicas, cómo contactar con su delegado de protección de datos y cómo ejercer tus derechos ante Meta.</li>
      </ul>
      <p>Si nos contactas por WhatsApp, tus mensajes se tratan por WhatsApp (Meta) conforme a sus propias condiciones y política de privacidad.</p>
      <p>Podremos comunicar datos a las administraciones públicas, como la administración tributaria, cuando exista una obligación legal.</p>

      <h2>5. Transferencias internacionales</h2>
      <p>Vercel, Upstash, Resend, Google y Stripe tienen su sede en Estados Unidos o pertenecen a grupos con sede en ese país, por lo que tus datos pueden transferirse allí o ser accesibles desde allí, aunque se almacenen en la UE. Todos ellos están adheridos al Marco de Privacidad de Datos UE-EE. UU. (EU-U.S. Data Privacy Framework), respecto del cual la Comisión Europea ha adoptado una decisión de adecuación (art. 45 RGPD). Sus contratos de encargo incluyen además, como garantía adicional, las cláusulas contractuales tipo aprobadas por la Comisión Europea (art. 46 RGPD). Puedes solicitarnos una copia de estas garantías en <Mail />.</p>
      <p>Si aceptas las cookies de publicidad, los datos que recibe Google para Google Ads también pueden transferirse a Google LLC, en Estados Unidos. Para ello, Google se basa en su adhesión al Marco de Privacidad de Datos UE-EE. UU.</p>
      <p>Si aceptas las cookies de publicidad, Meta puede transferir datos a Meta Platforms, Inc., en Estados Unidos, también adherida al Marco de Privacidad de Datos UE-EE. UU.</p>

      <h2>6. Plazos de conservación</h2>
      <ul>
        <li><strong>Consultas y solicitudes de demo que no terminan en contrato:</strong> se suprimen a los 12 meses del último contacto contigo.</li>
        <li><strong>Webs de demo:</strong> se borran si decides no seguir adelante, tal como prometemos en la página de la demo, y en todo caso un mes después de enviarte el enlace si no respondes.</li>
        <li><strong>Datos de clientes y contables:</strong> durante la vigencia del contrato y, después, durante los plazos que exige la Ley de Contabilidad finlandesa (kirjanpitolaki 1336/1997, capítulo 2, artículo 10): 10 años para los libros contables y las cuentas anuales, y 6 años para los justificantes, como las facturas, contados desde el final del año en que terminó el ejercicio. El resto de datos de clientes se conserva mientras puedan derivarse responsabilidades del contrato y después se suprime.</li>
        <li><strong>Resúmenes de direcciones IP para limitar envíos:</strong> 10 minutos.</li>
        <li><strong>Registros del alojamiento:</strong> el breve plazo que fija Vercel por motivos de seguridad y funcionamiento.</li>
        <li><strong>Cookies de estadística y de publicidad:</strong> consulta la <Link href={legalPath('es', 'cookies')}>política de cookies</Link>.</li>
        <li><strong>Datos que recibe Google para Google Ads:</strong> las cookies duran 90 días. Google indica que <a href="https://policies.google.com/technologies/ads?hl=es" target="_blank" rel="noreferrer">anonimiza sus registros de anuncios</a> eliminando parte de la dirección IP a los 9 meses y la información de las cookies a los 18 meses.</li>
        <li><strong>Datos enviados a Meta con el píxel de Meta:</strong> las condiciones comerciales de Meta le permiten conservarlos hasta dos años. Su política de privacidad explica cuánto tiempo conserva los datos para sus propias finalidades.</li>
      </ul>

      <h2>7. Tus derechos</h2>
      <p>Puedes ejercer los derechos de:</p>
      <ul>
        <li><strong>acceso</strong> a tus datos y obtención de una copia</li>
        <li><strong>rectificación</strong> de los datos inexactos o incompletos</li>
        <li><strong>supresión</strong> cuando ya no sean necesarios o retires tu consentimiento</li>
        <li><strong>limitación</strong> del tratamiento, por ejemplo mientras se comprueba una reclamación</li>
        <li><strong>oposición</strong> al tratamiento basado en el interés legítimo</li>
        <li><strong>portabilidad</strong>: recibir los datos que nos facilitaste en un formato estructurado y de lectura mecánica, o que los transmitamos a otro responsable</li>
        <li><strong>retirada del consentimiento</strong> en cualquier momento, sin que ello afecte a la licitud del tratamiento anterior. Para las cookies de estadística y de publicidad, usa <CookieSettingsButton label="Configurar cookies" className="zv-inline-btn" />, enlace que también está en el pie de todas las páginas.</li>
      </ul>
      <p>Para ejercerlos, escríbenos a <Mail /> indicando el derecho que quieres ejercer. Podremos pedirte que acredites tu identidad. Te responderemos en el plazo de un mes, prorrogable dos meses más en solicitudes complejas, en cuyo caso te explicaremos el motivo.</p>

      <h2>8. Reclamaciones</h2>
      <p>Si consideras que no hemos tratado tus datos correctamente, cuéntanoslo primero para que podamos solucionarlo. También tienes derecho a presentar una reclamación ante una autoridad de control. Nuestra autoridad principal es el Defensor de la Protección de Datos de Finlandia (Tietosuojavaltuutetun toimisto, <a href="https://tietosuoja.fi/en" target="_blank" rel="noreferrer">tietosuoja.fi</a>). Si resides en España, puedes dirigirte también a la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noreferrer">aepd.es</a>), o a la autoridad del país de la UE en el que residas o trabajes.</p>

      <h2>9. Decisiones automatizadas</h2>
      <p>No tomamos decisiones sobre ti basadas únicamente en el tratamiento automatizado ni elaboramos perfiles tuyos por nuestra cuenta. Si aceptas las cookies de publicidad, Meta puede combinar los datos de tu visita con otra información que tenga sobre ti para elaborar un perfil y decidir qué anuncios mostrarte. Puedes hacer que dejemos de enviar estos datos en cualquier momento retirando tu consentimiento.</p>

      <h2>10. Seguridad</h2>
      <p>Aplicamos medidas técnicas y organizativas para proteger tus datos, como conexiones cifradas (HTTPS), acceso restringido a nuestra área de administración y proveedores que cumplen estándares de seguridad reconocidos.</p>

      <h2>11. Cambios en esta política</h2>
      <p>Podemos actualizar esta política cuando cambien nuestros servicios o la normativa. La fecha que figura al principio indica la última actualización.</p>
    </>
  )
}

export function CookiesEs() {
  return (
    <>
      <p>Las cookies son pequeños archivos que una web guarda en tu navegador. Los navegadores tienen además sistemas de almacenamiento similares, llamados localStorage y sessionStorage. Esta política, elaborada conforme al artículo 22.2 de la LSSI-CE y a la Guía sobre el uso de las cookies de la Agencia Española de Protección de Datos, enumera todo lo que zevu.cc guarda en tu navegador.</p>

      <h2>1. Qué utilizamos</h2>
      <p>Solo utilizamos almacenamiento estrictamente necesario, salvo que aceptes algo más. Con tu consentimiento, usamos también Google Analytics para contar las visitas, y la medición de Google Ads y el píxel de Meta para medir nuestros anuncios. No insertamos mapas, vídeos ni publicaciones de redes sociales que instalen sus propias cookies. Las tipografías se sirven desde nuestra propia web, no desde los servidores de Google.</p>
      <div className="zv-table">
        <table>
          <thead><tr><th>Nombre</th><th>Proveedor</th><th>Finalidad</th><th>Duración</th><th>Tipo</th></tr></thead>
          <tbody>
            <tr><td><code>{CONSENT_KEY}</code></td><td>Zevu (zevu.cc)</td><td>Recuerda tu elección de cookies, para no preguntarte en cada página.</td><td>{CONSENT_MONTHS} meses; después volvemos a preguntar</td><td>localStorage, propia. Técnica, estrictamente necesaria.</td></tr>
            <tr><td><code>zv-demobar-closed</code></td><td>Zevu (zevu.cc)</td><td>Recuerda que has cerrado la barra de la demo gratuita en el blog.</td><td>Hasta que cierras la pestaña</td><td>sessionStorage, propia. Técnica, solicitada por ti.</td></tr>
            <tr><td><code>zevu_admin</code></td><td>Zevu (zevu.cc)</td><td>Mantiene la sesión del administrador del sitio en el área de administración. Nunca se instala a los visitantes.</td><td>7 días o hasta cerrar sesión</td><td>Cookie propia. Técnica, estrictamente necesaria.</td></tr>
            <tr><td><code>_ga</code></td><td>Google (Google Analytics)</td><td>Distingue a los visitantes para contar las visitas y saber qué páginas se usan.</td><td>2 años</td><td>Cookie instalada en zevu.cc por el código de Google. De estadística. <strong>Solo con tu consentimiento.</strong></td></tr>
            <tr><td><code>{gaCookie}</code></td><td>Google (Google Analytics)</td><td>Mantiene el estado de tu visita (sesión) para Google Analytics.</td><td>2 años</td><td>Cookie instalada en zevu.cc por el código de Google. De estadística. <strong>Solo con tu consentimiento.</strong></td></tr>
            <tr><td><code>_gcl_au</code></td><td>Google (Google Ads)</td><td>Identifica tu navegador para medir si nuestros anuncios de Google generan solicitudes de demo y clics en WhatsApp.</td><td>90 días</td><td>Cookie instalada en zevu.cc por el código de Google. De publicidad. <strong>Solo con tu consentimiento.</strong></td></tr>
            <tr><td><code>_gcl_aw</code>, <code>_gcl_gs</code>, <code>_gcl_gb</code>, <code>_gcl_ag</code></td><td>Google (Google Ads)</td><td>Recuerdan el clic en el anuncio que te trajo aquí. Solo se instalan si llegas desde uno de nuestros anuncios de Google, y no siempre todas.</td><td>90 días</td><td>Cookie instalada en zevu.cc por el código de Google. De publicidad. <strong>Solo con tu consentimiento.</strong></td></tr>
            <tr><td><code>_gcl_ls</code></td><td>Google (Google Ads)</td><td>Recuerda tu último clic en un anuncio, como las cookies anteriores, y datos técnicos para medirlo.</td><td>Hasta que retires el consentimiento o borres los datos del navegador. El código de Google descarta los clics a los 90 días.</td><td>localStorage, instalado en zevu.cc por el código de Google. De publicidad. <strong>Solo con tu consentimiento.</strong></td></tr>
            <tr><td><code>_fbp</code></td><td>Meta (píxel de Meta)</td><td>Identifica tu navegador para medir y mejorar nuestros anuncios en Facebook e Instagram.</td><td>Unos 90 días</td><td>Cookie instalada en zevu.cc por el código de Meta. De publicidad. <strong>Solo con tu consentimiento.</strong></td></tr>
            <tr><td><code>_fbc</code></td><td>Meta (píxel de Meta)</td><td>Recuerda el clic en el anuncio que te trajo aquí. Solo se instala si llegas desde un enlace de Facebook o Instagram.</td><td>Unos 90 días</td><td>Cookie instalada en zevu.cc por el código de Meta. De publicidad. <strong>Solo con tu consentimiento.</strong></td></tr>
            <tr><td><code>multiFbc</code>, <code>fbcEbpOrigin</code></td><td>Meta (píxel de Meta)</td><td>Recuerdan tus últimos clics en anuncios, como <code>_fbc</code>. Solo se instalan si llegas desde un enlace de Facebook o Instagram.</td><td>Hasta que retires el consentimiento o borres los datos del navegador. El código de Meta descarta los clics de más de 90 días.</td><td>localStorage, instalado en zevu.cc por el código de Meta. De publicidad. <strong>Solo con tu consentimiento.</strong></td></tr>
            <tr><td><code>lastExternalReferrer</code>, <code>lastExternalReferrerTime</code></td><td>Meta (píxel de Meta)</td><td>Recuerdan si llegaste por última vez desde Facebook, Instagram u otro sitio, y cuándo.</td><td>Hasta que retires el consentimiento o borres los datos del navegador. El código de Meta los renueva a los 90 días.</td><td>localStorage, instalado en zevu.cc por el código de Meta. De publicidad. <strong>Solo con tu consentimiento.</strong></td></tr>
          </tbody>
        </table>
      </div>

      <h2>2. Tu elección</h2>
      <p>Un aviso te permite aceptar o rechazar las cookies, o elegir por finalidad en <strong>Configurar</strong>. Hay dos finalidades, y ambas están desactivadas hasta que las actives:</p>
      <ul>
        <li><strong>Estadísticas:</strong> Google Analytics.</li>
        <li><strong>Publicidad:</strong> la medición de Google Ads y el píxel de Meta. Google Ads mide a través de Google Analytics, así que solo funciona si aceptas también las estadísticas.</li>
      </ul>
      <p><strong>Aceptar</strong> activa las dos. Si pulsas <strong>Rechazar</strong>, o no respondes, ninguna de estas herramientas se carga, instala cookies ni recibe nada, y la web funciona exactamente igual.</p>
      <p>Puedes cambiar tu elección en cualquier momento en <CookieSettingsButton label="Configurar cookies" className="zv-inline-btn" />, enlace que también está en el pie de todas las páginas. Si desactivas una finalidad, borramos sus cookies y su almacenamiento indicados arriba y dejamos de usar sus herramientas.</p>
      <p>También puedes bloquear o eliminar las cookies desde la configuración de tu navegador. Si bloqueas el almacenamiento técnico, es posible que la web no recuerde tus preferencias.</p>

      <h2>3. Google Analytics</h2>
      <p>Google Analytics es un servicio de Google Ireland Limited (Gordon House, Barrow Street, Dublín 4, Irlanda). Los datos pueden transferirse a Google LLC, en Estados Unidos, adherida al Marco de Privacidad de Datos UE-EE. UU. Google Analytics 4 no registra ni almacena direcciones IP. Más información en la <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noreferrer">política de privacidad de Google</a> y en <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noreferrer">cómo utiliza Google los datos de los sitios que usan sus servicios</a>. Hemos configurado Google Analytics para conservar los datos de las visitas durante 2 meses; transcurrido ese plazo, Google los elimina.</p>

      <h2>4. Google Ads</h2>
      <p>Google Ads es un servicio de Google Ireland Limited (Gordon House, Barrow Street, Dublín 4, Irlanda). Si aceptas las cookies de publicidad, Google Analytics comunica a Google Ads que una visita procedente de nuestro anuncio ha terminado en una solicitud de demo o en un clic en WhatsApp. Así sabemos qué anuncios funcionan. Para ello, Google recibe también las páginas que visitas, tu dirección IP, los datos de tu navegador y los identificadores de las cookies anteriores, y puede usar sus propias cookies en sus dominios, como google.com y doubleclick.net.</p>
      <p>No enviamos a Google tu nombre, correo electrónico, teléfono ni mensaje. No usamos estos datos para anuncios personalizados ni remarketing. Los datos pueden transferirse a Google LLC, en Estados Unidos, adherida al Marco de Privacidad de Datos UE-EE. UU. Más información en la <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noreferrer">política de privacidad de Google</a> y en el apartado 4 de nuestra <Link href={legalPath('es', 'privacy')}>política de privacidad</Link>.</p>

      <h2>5. Píxel de Meta</h2>
      <p>Si aceptas las cookies de publicidad, utilizamos el píxel de Meta, un servicio de Meta Platforms Ireland Limited (Merrion Road, Dublín 4, D04 X2K5, Irlanda), para medir y mejorar nuestros anuncios en Facebook e Instagram. Indica a Meta qué páginas visitas y que se ha enviado una solicitud de demo o se ha pulsado un enlace de WhatsApp, junto con tu dirección IP, los datos de tu navegador y los identificadores de las cookies anteriores. No enviamos a Meta tu nombre, correo electrónico, teléfono, nombre del negocio, enlace ni mensaje.</p>
      <p>Meta puede vincular esta información a tu cuenta de Facebook o Instagram, puede usar sus propias cookies en facebook.com y utiliza además los datos para sus propias finalidades, incluida la personalización de los anuncios que ves. Sus condiciones comerciales le permiten conservar los datos hasta dos años. Meta y nosotros somos corresponsables de la recogida de los datos y de su envío a Meta; consulta el apartado 4 de nuestra <Link href={legalPath('es', 'privacy')}>política de privacidad</Link>. Los datos pueden transferirse a Meta Platforms, Inc., en Estados Unidos, adherida al Marco de Privacidad de Datos UE-EE. UU. Más información en la <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noreferrer">política de privacidad de Meta</a> y en <a href="https://www.facebook.com/privacy/policies/cookies" target="_blank" rel="noreferrer">su política de cookies</a>.</p>

      <h2>6. Más información</h2>
      <p>El tratamiento de datos personales en general se explica en la <Link href={legalPath('es', 'privacy')}>política de privacidad</Link>. Dudas: <Mail />.</p>
    </>
  )
}
