/*
 * One small line icon per article, keyed by its translation group, so EN and ES share it. A single black line on a
 * 48 x 48 grid, one simple object each. Keep new ones just as plain: no fills, no second colour.
 */
const o = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
const BROWSER = 'M5 9h38v30H5zM5 16h38'
const BUBBLE = 'M6 9h36v24H22l-8 7v-7H6z'

const ART: Record<string, string> = {
  'allergen-menu': 'M24 43V17M24 17c-4-3-4-8 0-12 4 4 4 9 0 12M24 26c-6 0-9-3-9-8 6 0 9 3 9 8M24 26c6 0 9-3 9-8-6 0-9 3-9 8M24 35c-6 0-9-3-9-8 6 0 9 3 9 8M24 35c6 0 9-3 9-8-6 0-9 3-9 8',
  'attract-tourists': 'M7 15h34v25H7zM18 15V8h12v7M15 15v25M33 15v25',
  'average-spend': 'M7 40h34M10 40v-8h6v8M21 40V22h6v18M32 40V10h6v30',
  'bad-review': `${BUBBLE}M24 13.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z`,
  'bar-customers': 'M14 10h20v5H14zM18 15l-4 27M30 15l4 27M16 30h16',
  'bar-website': `${BROWSER}M17 21h14l-7 7zM24 28v7M20 35h8`,
  'chatgpt-recommendations': 'M22 8c1.5 11 5 14.5 16 16-11 1.5-14.5 5-16 16-1.5-11-5-14.5-16-16 11-1.5 14.5-5 16-16M38 6v8M34 10h8',
  'coffee-shop-customers': 'M13 14h22l-3 28H16zM11 14l2-6h22l2 6zM14 22h20M15 32h18',
  'coffee-shop-website': `${BROWSER}M16 22h14v5a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6zM30 24h2a2.5 2.5 0 0 1 0 5h-2`,
  'compete-with-chains': 'M9 21v20h30V21M6 21l4-12h28l4 12zM20 41V29h8v12',
  'delivery-commissions': 'M22 9a17 17 0 1 0 17 17H22zM28 20V4a16 16 0 0 1 16 16z',
  'digital-menu': 'M13 5h22v38H13zM18 12h5v5h-5zM25 12h5v5h-5zM18 19h5v5h-5zM27 21.5h1M21 37h6',
  'direct-bookings': 'M8 35h32M11 35a13 13 0 0 1 26 0M24 22v-5M20 17h8',
  'empty-weekdays': 'M15 6v36M15 26h18v16M15 32h18',
  'food-photos': `M6 14h9l3-5h12l3 5h9v25H6z${o(24, 26, 8)}`,
  'gift-cards': 'M6 17h36v24H6zM6 27h36M24 17v24M24 17c-9 0-13-10-6-10 4 0 6 5 6 10 0-5 2-10 6-10 7 0 3 10-6 10',
  'google-maps': `M24 43C19 35 11 28 11 19a13 13 0 0 1 26 0c0 9-8 16-13 24z${o(24, 19, 5)}`,
  'google-reviews': 'M24 6l5.5 11.8 12.9 1.6-9.5 8.9 2.5 12.8L24 34.8l-11.4 6.3 2.5-12.8-9.5-8.9 12.9-1.6z',
  'group-bookings': `M7 18h34v12H7z${[13, 24, 35].map(x => o(x, 11, 3) + o(x, 37, 3)).join('')}`,
  'hiring-web-designer': 'M8 40l3-11L33 7l8 8-22 22zM28 12l8 8M11 29l8 8',
  'instagram-bookings': 'M24 40C10 31 6 25 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 7-4 13-18 22z',
  'low-season': 'M5 30h38M13 30a11 11 0 0 1 22 0M24 8v6M9 15l4 4M39 15l-4 4M12 36h24M18 42h12',
  'menu-translation': 'M5 7h24v18H17l-6 6v-6H5zM34 17h9v18h-6v6l-6-6H19v-5',
  'more-customers': `M12 6v18M12 32v10M24 6v6M24 20v22M36 6v22M36 36v6${o(12, 28, 4)}${o(24, 16, 4)}${o(36, 32, 4)}`,
  'no-shows': `${o(24, 24, 18)}M24 13v11l7 5`,
  'not-on-google-maps': `${o(21, 21, 14)}M31 31l11 11M17 17l8 8M25 17l-8 8`,
  'online-bookings': 'M7 10h34v31H7zM7 19h34M16 5v9M32 5v9M18 30l5 5 8-9',
  'restaurant-advertising': 'M7 19h9l19-10v30L16 29H7zM14 29l3 12h6l-3-10M41 20v8',
  'restaurant-events': `M18 35V11l22-5v24M18 18l22-5${o(13, 35, 5)}${o(35, 30, 5)}`,
  'restaurant-opening': 'M10 42V6h22v36M5 42h38M32 11l7 4v27M26 23v4',
  'restaurant-promotions': `M6 24L20 9h22v30H20z${o(18, 24, 2.5)}M32 18v12M26 24h12`,
  'restaurant-regulars': 'M40 21A17 17 0 0 0 9 16M8 27a17 17 0 0 0 31 5M9 7v9h9M39 41v-9h-9',
  'restaurant-terrace': 'M5 23a19 16 0 0 1 38 0zM24 7v35M16 42h16',
  'restaurant-website': `${BROWSER}M14 32h20M16 32a8 8 0 0 1 16 0M24 24v-2`,
  tripadvisor: 'M24 5v38M11 10h23l5 5-5 5H11zM37 24H15l-5 5 5 5h22zM18 43h12',
  'valentines-day': 'M12 8h14v8a7 7 0 0 1-14 0zM19 23v17M13 40h12M37 17c-6-4-6-9-3-9 2 0 3 2 3 3 0-1 1-3 3-3 3 0 3 5-3 9z',
  'website-cost': 'M11 6h26v36l-4.3-3-4.4 3-4.3-3-4.3 3-4.4-3-4.3 3zM17 15h14M17 22h14M25 29h6',
  'website-no-customers': `${o(24, 27, 15)}M24 27v-9M20 6h8M24 6v6M36 13l3-3`,
  'whatsapp-bookings': `${BUBBLE}M15 21l5 5 10-10`,
}

/** The path of the article's icon, or null for articles without one. */
export function articleArt(group: string): string | null {
  return Object.hasOwn(ART, group) ? ART[group] : null
}
