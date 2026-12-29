import type { ConceptKey, Locale, SiteContent } from '@/lib/content'
import { SpainTime } from '@/components/site/Clock'

/*
 * Phone versions of the homepage concepts (components/site/Concepts.tsx). Drawn in HTML and CSS,
 * so there is no image to download, and the frame's size is fixed before anything loads.
 */
const T = {
  en: {
    fish: 'Fish from the morning boats, grilled over oak.', book: 'Book a table', today: 'Today',
    open: 'Open till 03:00', tonight: 'Tonight 22:00', week: [['Thu', 'Jazz trio'], ['Fri', 'DJ Lola'], ['Sat', 'Mezcal night'], ['Sun', 'Vermut 13h']],
    now: 'Now serving', board: [['07:30', 'Doors open'], ['08:00', 'Croissants'], ['09:30', 'Banana bread'], ['11:00', 'Pour-over'], ['15:00', 'Last call']], order: 'Order ahead',
  },
  es: {
    fish: 'Pescado de las barcas de la mañana, a la brasa de encina.', book: 'Reservar mesa', today: 'Hoy',
    open: 'Abierto hasta las 03:00', tonight: 'Esta noche 22:00', week: [['Jue', 'Trío de jazz'], ['Vie', 'DJ Lola'], ['Sáb', 'Noche de mezcal'], ['Dom', 'Vermut 13h']],
    now: 'Ahora servimos', board: [['07:30', 'Abrimos'], ['08:00', 'Cruasanes'], ['09:30', 'Pan de plátano'], ['11:00', 'Café de filtro'], ['15:00', 'Última ronda']], order: 'Pide para recoger',
  },
}
type Texts = (typeof T)['en']

const Burger = () => <span className="p-burger"><i /><i /></span>

function Oleaje({ t }: { t: Texts }) {
  return (
    <div className="p-ol">
      <div className="p-top"><span className="p-ol-logo">Oleaje</span><Burger /></div>
      <div className="p-ol-h">Del mar,<br /><em>a la mesa.</em></div>
      <p>{t.fish}</p>
      <span className="p-ol-btn">{t.book}</span>
      <div className="p-ol-arch"><div className="c-ol-sun" /><div className="c-ol-waves" /></div>
      <div className="p-ol-strip"><b>{t.today}</b><span>Atún rojo <i>24</i></span><span>Pulpo a la brasa <i>18</i></span></div>
    </div>
  )
}

function Nocturno({ t }: { t: Texts }) {
  return (
    <div className="p-no">
      <div className="p-top"><span className="p-no-open"><b>●</b> {t.open}</span><Burger /></div>
      <div className="p-no-main">
        <div className="p-no-h">Noc<span>turno</span></div>
        <div className="p-no-tonight"><div><i /> {t.tonight}<br />Vermut &amp; vinyl</div><b>2×1</b></div>
      </div>
      <div className="p-no-week">{t.week.map(([d, w]) => <div key={d}>{d}<b>{w}</b></div>)}</div>
    </div>
  )
}

function Almendro({ t }: { t: Texts }) {
  return (
    <div className="p-al">
      <div className="p-top"><span className="p-al-logo">almendro</span><Burger /></div>
      <div>
        <span className="p-al-now">{t.now}</span>
        <span className="p-al-time"><SpainTime /></span>
      </div>
      <div className="p-al-board">{t.board.map(([h, w], i) => <div key={h} className={i === 1 ? 'is-hot' : undefined}><span>{h}</span><span>{w}</span></div>)}</div>
      <span className="p-al-btn">{t.order} →</span>
    </div>
  )
}

const RENDER: Partial<Record<ConceptKey, (p: { t: Texts }) => React.ReactElement>> = { oleaje: Oleaje, nocturno: Nocturno, almendro: Almendro }

/** `lazy`: the browser skips drawing it until it is near the screen. */
export default function PhoneExample({ k, c, locale, lazy }: { k: ConceptKey; c: SiteContent; locale: Locale; lazy?: boolean }) {
  const concept = c.concepts.find(x => x.key === k)!
  const Body = RENDER[k]
  if (!Body) return null
  return (
    <div className="zv-phone">
      <div className={`zv-phone-screen${lazy ? ' is-lazy' : ''}`} role="img" aria-label={c.workSection.frameAria(concept.name, concept.kind)}>
        <Body t={T[locale]} />
      </div>
    </div>
  )
}
