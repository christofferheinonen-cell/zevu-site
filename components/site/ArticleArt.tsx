/*
 * One line drawing per article, keyed by its translation group, so EN and ES share it. Thin black lines on a
 * 120 x 90 grid with a single spot of orange (`spot`, drawn under the lines; white on the orange lead cover).
 * Keep new ones as plain: one small idea, one spot, no other fills.
 */
export interface Art { line: string; spot: string }

const o = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`
const star = (x: number, y: number, r: number) =>
  `M${Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI * i) / 5 - Math.PI / 2, d = i % 2 ? r * 0.45 : r
    return `${(x + d * Math.cos(a)).toFixed(1)} ${(y + d * Math.sin(a)).toFixed(1)}`
  }).join('L')}z`
const heart = (x: number, y: number, s: number) =>
  `M${x} ${y + 10 * s}c${-14 * s} ${-9 * s} ${-12 * s} ${-19 * s} ${-6 * s} ${-19 * s}c${4 * s} 0 ${6 * s} ${3 * s} ${6 * s} ${5 * s}c0 ${-2 * s} ${2 * s} ${-5 * s} ${6 * s} ${-5 * s}c${6 * s} 0 ${8 * s} ${10 * s} ${-6 * s} ${19 * s}z`
const coins = (x: number, n: number, from = 0) => Array.from({ length: n }, (_, i) => `M${x} ${66 - (i + from) * 8}h18a4 4 0 0 1 0 8h-18a4 4 0 0 1 0-8z`).join('')

const BROWSER = 'M20 15h80v60H20zM20 26h80M26 20.5h.01M31 20.5h.01M36 20.5h.01'
const FORK = 'M14 22v11a5 5 0 0 0 10 0V22M19 22v46'
const KNIFE = 'M101 68V22c6 3 8 12 8 25h-8'
const row = (n: number, x: number, step: number, f: (x: number, i: number) => string) => Array.from({ length: n }, (_, i) => f(x + i * step, i)).join('')

const ART: Record<string, Art> = {
  // A plate with an ear of wheat on it
  'allergen-menu': {
    line: `${FORK}${KNIFE}${o(60, 45, 31)}M60 68V36M60 36c-5-4-5-11 0-16 5 5 5 12 0 16M60 48c-8 0-12-4-12-11 8 0 12 4 12 11M60 48c8 0 12-4 12-11-8 0-12 4-12 11M60 60c-8 0-12-4-12-11 8 0 12 4 12 11M60 60c8 0 12-4 12-11-8 0-12 4-12 11`,
    spot: 'M60 36c-5-4-5-11 0-16 5 5 5 12 0 16z',
  },
  // A suitcase that is a table setting
  'attract-tourists': {
    line: `M22 28h76v46H22zM47 28v-9h26v9M30 74v4M90 74v4${o(60, 51, 16)}M32 40v5a3 3 0 0 0 6 0v-5M35 40v22M84 62V40c4 2 5 7 5 13h-5`,
    spot: o(60, 51, 9),
  },
  'average-spend': { line: `${coins(20, 2)}${coins(51, 4)}${coins(82, 7)}M10 74h100`, spot: coins(82, 1, 6) },
  'bad-review': { line: `M18 18h84v42H54L40 74V60H18z${row(5, 32, 14, x => star(x, 39, 5.5))}`, spot: star(32, 39, 5.5) },
  // Three stools, one taken
  'bar-customers': {
    line: `M12 32h96v6H12z${row(3, 30, 30, x => `M${x - 9} 48h18v5h-18zM${x - 5} 53l-4 25M${x + 5} 53l4 25M${x - 7} 66h14`)}M54 14h12l-2 18h-8zM55 20h10`,
    spot: 'M51 48h18v5H51zM55 20h10l-1 12h-8z',
  },
  'bar-website': { line: `${BROWSER}M44 34h32L60 51zM60 51v16M51 67h18M64 44l11-15`, spot: 'M49.5 40h21L60 51z' },
  // The assistant's answer is a plate
  'chatgpt-recommendations': {
    line: `M16 20h66v42H42L30 74V62H16z${o(49, 41, 12)}${o(49, 41, 6)}M27 31v6a3 3 0 0 0 6 0v-6M30 31v20M67 51V31c4 2 5 6 5 11h-5`,
    spot: 'M94 12c1.5 10 5 13.5 14 15-9 1.5-12.5 5-14 15-1.5-10-5-13.5-14-15 9-1.5 12.5-5 14-15z',
  },
  // A cup that is happy to see you again
  'coffee-shop-customers': { line: 'M42 24h36l-4 54H46zM39 24l3-9h36l3 9zM43.5 40h33M45.2 64h29.6M53 49v1M67 49v1M54 55q6 5 12 0', spot: 'M43.5 40h33l-1.7 24H45.2z' },
  'coffee-shop-website': { line: `${BROWSER}M44 44h28v8a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12zM72 47h3a5 5 0 0 1 0 10h-4M53 38q-3-3 0-6M62 38q-3-3 0-6M40 69h36`, spot: 'M44 49h28v3a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12z' },
  // The small place between two blocks
  'compete-with-chains': {
    line: `M10 76h100M14 76V14h24v62M82 76V14h24v62${[24, 36, 48].map(y => `M21 ${y}h3M28 ${y}h3M89 ${y}h3M96 ${y}h3`).join('')}M46 58v18M74 58v18M43 58l5-12h24l5 12zM56 76V65h8v11`,
    spot: 'M43 58l5-12h24l5 12z',
  },
  // The platform's slice
  'delivery-commissions': { line: `M56 48V18a30 30 0 1 0 30 30zM64 40V10a30 30 0 0 1 30 30z${o(44, 38, 3)}${o(42, 56, 3)}${o(62, 62, 3)}${o(74, 28, 3)}`, spot: 'M64 40V10a30 30 0 0 1 30 30z' },
  'digital-menu': { line: 'M40 8h40v74H40zM56 76h8M47 18h10v10H47zM63 18h10v10H63zM47 34h10v10H47zM64 35h.01M72 35h.01M68 39h.01M64 43h.01M72 43h.01M47 53h26M47 60h18', spot: 'M47 66h26v5H47z' },
  // The bell on the counter
  'direct-bookings': { line: `M24 70h72M30 64a30 30 0 0 1 60 0zM60 34v-5M34 28l-6-6M86 28l6-6M46 19l-3-8M74 19l3-8${o(60, 25, 4)}`, spot: o(60, 25, 4) },
  // A week of plates: only the weekend is full
  'empty-weekdays': { line: `${row(7, 18, 14, x => o(x, 42, 5.5))}M8 54h104M20 54v22M100 54v22`, spot: row(3, 74, 14, x => o(x, 42, 5.5)) },
  // A fried egg, framed
  'food-photos': { line: 'M22 28V14h14M84 14h14v14M98 62v14H84M36 76H22V62M42 50c-6-10 4-23 15-20 8-6 22-1 22 10 5 9-3 19-12 18-7 6-21 3-25-8z', spot: o(61, 44, 8) },
  'gift-cards': { line: 'M20 32h80v44H20zM42 32v44M42 32c-14 0-19-15-10-17 7-1 10 9 10 17 0-8 3-18 10-17 9 2 4 17-10 17M66 60h24M76 67h14', spot: 'M42 32c-14 0-19-15-10-17 7-1 10 9 10 17zM42 32c0-8 3-18 10-17 9 2 4 17-10 17z' },
  'google-maps': { line: `M60 66C53 54 42 45 42 31a18 18 0 0 1 36 0c0 14-11 23-18 35z${o(60, 31, 8)}M44 56l-20 6v18l24-7 24 7 24-7V55l-18 5M48 66v7M72 68v12`, spot: o(60, 31, 8) },
  'google-reviews': { line: `${star(60, 42, 21)}${star(30, 50, 11)}${star(90, 50, 11)}${star(10, 55, 6)}${star(110, 55, 6)}`, spot: star(60, 42, 21) },
  'group-bookings': { line: `M16 32h88v26H16z${row(5, 28, 16, x => `${o(x, 45, 5)}M${x - 5} 26v-6h10v6M${x - 5} 64v6h10v-6`)}`, spot: o(76, 45, 5) },
  // A question in place of the website
  'hiring-web-designer': { line: `${BROWSER}M52 42a8 8 0 1 1 12 7c-3 2-4 3-4 7`, spot: o(60, 64, 3.5) },
  'instagram-bookings': { line: `M28 14h50v64H28zM34 20h38v38H34z${o(53, 39, 12)}${o(53, 39, 6)}`, spot: heart(92, 21, 1.1) },
  'low-season': { line: 'M12 52h96M24 60h72M38 68h44M52 76h16M38 52a22 22 0 0 1 44 0M16 28q5-6 10 0 5-6 10 0M88 18q4-5 8 0 4-5 8 0', spot: 'M38 52a22 22 0 0 1 44 0z' },
  'menu-translation': { line: 'M14 16h46v34H38L28 60V50H14zM68 32h38v34H92v10L82 66H52V56M29 42l8-19 8 19M32 35h10M74 58V44l12 14V44', spot: 'M73 40.5q3.5-6 7-2.5t7-2.5v3q-3.5 6-7 2.5t-7 2.5z' },
  // Five levers
  'more-customers': { line: [54, 34, 62, 24, 46].map((y, i) => { const x = 24 + i * 18; return `M${x} 14v${y - 19}M${x} ${y + 5}V76M${x - 6} ${y - 5}h12v10h-12z` }).join(''), spot: 'M72 19h12v10H72z' },
  // The plate is a clock, and they are late
  'no-shows': { line: `${FORK}${KNIFE}${o(60, 45, 31)}M60 19v4M60 67v4M34 45h4M82 45h4M60 45V27M60 45l13 8`, spot: 'M60 45V25a20 20 0 0 1 17 30.5z' },
  // Looking in the wrong place
  'not-on-google-maps': { line: `${o(44, 42, 24)}M61 59l19 19M32 42a12 12 0 0 1 12-12`, spot: 'M94 42C89 34 82 28 82 19a12 12 0 0 1 24 0c0 9-7 15-12 23z' },
  'online-bookings': { line: `M24 20h72v56H24zM24 34h72M40 13v13M80 13v13${row(4, 34, 15, x => `M${x} 44h7`)}M34 55h7M49 55h7M34 66h7M49 66h7M72 64l5 5 10-11`, spot: 'M66 53h24v19H66z' },
  'restaurant-advertising': { line: 'M20 36h20l36-19v52L40 50H20zM40 36v14M28 50l5 26h10l-5-26M86 43h16M84 31l13-8M84 55l13 8', spot: 'M20 36h20v14H20z' },
  'restaurant-events': { line: `M26 14h26c4 20-2 31-13 31S22 34 26 14zM39 45v28M28 73h22M74 62V24l28-7v38M74 33l28-7${o(67, 62, 7)}${o(95, 55, 7)}`, spot: 'M24.5 27h29c0 11-5 18-14.5 18s-14.5-7-14.5-18z' },
  // Ribbon still on the door
  'restaurant-opening': { line: 'M14 76h92M26 34v42M94 34v42M20 34l6-18h68l6 18zM43 16l-3 18M60 16v18M77 16l3 18M48 76V44h24v32M26 58h68M60 58l-10-6v12zM60 58l10-6v12z', spot: 'M60 58l-10-6v12zM60 58l10-6v12z' },
  'restaurant-promotions': { line: `M16 46l22-26h64v52H38z${o(36, 46, 4)}M72 35v22M61 46h22`, spot: o(72, 46, 17) },
  // One stamp to go
  'restaurant-regulars': { line: `M18 18h84v54H18z${row(5, 32, 14, x => o(x, 36, 5) + (`M${x - 2} 36l2 2 3-4`))}${row(5, 32, 14, (x, i) => o(x, 54, 5) + (i < 4 ? `M${x - 2} 54l2 2 3-4` : ''))}`, spot: o(88, 54, 5) },
  'restaurant-terrace': { line: 'M20 38a34 26 0 0 1 68 0zM54 12v66M42 38q1-19 12-26 11 7 12 26M36 58h36M22 50l3 14h12M25 64l-3 14M36 64l2 14M86 50l-3 14H71M83 64l3 14M72 64l-2 14', spot: o(97, 20, 8) },
  'restaurant-website': { line: `${BROWSER}M38 60a22 22 0 0 1 44 0zM34 66h52M60 38v-3`, spot: 'M38 60a22 22 0 0 1 44 0z' },
  tripadvisor: { line: 'M58 10v6M62 10v6M58 34v5M62 34v5M58 57v19M62 57v19M58 10h4M34 16h46l9 9-9 9H34zM86 39H40l-9 9 9 9h46zM48 76h24', spot: 'M34 16h46l9 9-9 9H34z' },
  'valentines-day': { line: `${FORK}${KNIFE}${o(60, 45, 31)}${o(60, 45, 24)}`, spot: heart(60, 45, 1.3) },
  'website-cost': { line: 'M36 10h48v68l-6-5-6 5-6-5-6 5-6-5-6 5-6-5-6 5zM44 20h20M44 30h14M70 30h6M44 38h18M70 38h6M44 46h12M70 46h6M44 55h32v10H44z', spot: 'M44 55h32v10H44z' },
  // Nobody has been here for a while
  'website-no-customers': { line: `${BROWSER}M100 26L66 60M100 26L62 38M100 26L88 64M82 26q0 6 1.5 5.5M71 26q0 9 3 8.2 1 8 7 10.8 5 7 11 6.5 2 5 8 5M83.5 31.3q1 4 5 6.2 3 4 7 4 2 2 4.5 1.5M42 26v22M37 50l-5-3M37 54h-6M38 58l-5 4M47 50l5-3M47 54h6M46 58l5 4`, spot: o(42, 54, 6) },
  'whatsapp-bookings': { line: 'M14 14h56v28H34L22 52V42H14zM22 24h34M22 32h22M44 52h60v22h-8v8l-10-8H44zM64 63l5 5 10-10M76 68l10-10', spot: 'M44 52h60v22h-8v8l-10-8H44z' },
}

/** The article's drawing, or null for articles without one. */
export function articleArt(group: string): Art | null {
  return Object.hasOwn(ART, group) ? ART[group] : null
}
