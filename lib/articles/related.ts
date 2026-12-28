import type { SectorKey } from '@/lib/content/types'
import type { Article } from './types'

/*
 * Hand-set internal links between articles, by translation group, so the
 * English and Spanish versions always match.
 *
 * RELATED: the "Keep reading" block, in order of preference. The first three
 * that are live are shown, so scheduled articles can be listed ahead of time.
 * Keep every article in at least two other articles' blocks, on every day of
 * the publishing schedule: adding one to a list pushes the third one out.
 */
const RELATED: Record<string, string[]> = {
  // Websites and menus
  'restaurant-website': ['website-cost', 'hiring-web-designer', 'website-no-customers', 'digital-menu'],
  'website-cost': ['hiring-web-designer', 'restaurant-website', 'website-no-customers', 'digital-menu'],
  'hiring-web-designer': ['website-cost', 'restaurant-website', 'restaurant-opening', 'online-bookings'],
  'website-no-customers': ['hiring-web-designer', 'website-cost', 'restaurant-advertising'],
  'bar-website': ['bar-customers', 'empty-weekdays', 'coffee-shop-website', 'instagram-bookings'],
  'coffee-shop-website': ['coffee-shop-customers', 'digital-menu', 'bar-website', 'google-maps'],
  'digital-menu': ['allergen-menu', 'average-spend', 'menu-translation', 'restaurant-website', 'online-bookings'],
  'allergen-menu': ['digital-menu', 'attract-tourists', 'average-spend', 'restaurant-website'],
  'menu-translation': ['allergen-menu', 'digital-menu', 'average-spend'],
  'average-spend': ['digital-menu', 'gift-cards', 'restaurant-regulars', 'more-customers'],

  // Google, reviews and being found
  'google-maps': ['not-on-google-maps', 'google-reviews', 'chatgpt-recommendations', 'restaurant-website'],
  'not-on-google-maps': ['google-maps', 'google-reviews', 'bad-review'],
  'google-reviews': ['bad-review', 'not-on-google-maps', 'chatgpt-recommendations', 'google-maps'],
  'bad-review': ['google-reviews', 'tripadvisor', 'not-on-google-maps', 'more-customers'],
  'chatgpt-recommendations': ['not-on-google-maps', 'google-reviews', 'restaurant-website'],
  tripadvisor: ['google-reviews', 'attract-tourists', 'bad-review'],

  // Bookings
  'online-bookings': ['no-shows', 'instagram-bookings', 'group-bookings', 'direct-bookings'],
  'direct-bookings': ['online-bookings', 'delivery-commissions', 'whatsapp-bookings', 'no-shows'],
  'no-shows': ['online-bookings', 'delivery-commissions', 'whatsapp-bookings', 'direct-bookings'],
  'whatsapp-bookings': ['no-shows', 'direct-bookings', 'online-bookings'],
  'group-bookings': ['restaurant-events', 'valentines-day', 'whatsapp-bookings', 'no-shows', 'online-bookings'],
  'delivery-commissions': ['direct-bookings', 'more-customers', 'compete-with-chains', 'online-bookings'],

  // Getting and keeping customers
  'more-customers': ['google-maps', 'empty-weekdays', 'gift-cards', 'instagram-bookings'],
  'attract-tourists': ['low-season', 'allergen-menu', 'menu-translation', 'google-reviews'],
  'instagram-bookings': ['online-bookings', 'food-photos', 'restaurant-opening', 'coffee-shop-customers', 'coffee-shop-website', 'more-customers'],
  'bar-customers': ['bar-website', 'empty-weekdays', 'restaurant-events', 'instagram-bookings'],
  'coffee-shop-customers': ['coffee-shop-website', 'compete-with-chains', 'google-reviews', 'instagram-bookings'],
  'compete-with-chains': ['more-customers', 'coffee-shop-customers', 'restaurant-promotions', 'google-reviews'],
  'restaurant-regulars': ['more-customers', 'gift-cards', 'low-season'],
  'restaurant-advertising': ['restaurant-promotions', 'food-photos', 'tripadvisor', 'instagram-bookings', 'google-maps', 'more-customers'],
  'food-photos': ['instagram-bookings', 'digital-menu', 'google-maps'],

  // Quiet days, seasons and occasions
  'empty-weekdays': ['low-season', 'restaurant-events', 'bar-customers', 'bar-website', 'more-customers'],
  'low-season': ['empty-weekdays', 'attract-tourists', 'restaurant-terrace', 'gift-cards', 'more-customers'],
  'restaurant-events': ['empty-weekdays', 'group-bookings', 'restaurant-terrace', 'low-season', 'online-bookings'],
  'restaurant-promotions': ['empty-weekdays', 'restaurant-regulars', 'gift-cards', 'average-spend'],
  'restaurant-terrace': ['low-season', 'restaurant-promotions', 'restaurant-events'],
  'gift-cards': ['valentines-day', 'online-bookings', 'more-customers', 'low-season'],
  'valentines-day': ['gift-cards', 'no-shows', 'restaurant-events'],
  'restaurant-opening': ['google-maps', 'restaurant-advertising', 'food-photos', 'instagram-bookings', 'google-reviews'],
}

/** Articles shown in the "Worth a read." section of each service page. */
const GUIDES: Partial<Record<SectorKey, string[]>> = {
  restaurants: ['website-cost', 'hiring-web-designer', 'restaurant-website'],
  bars: ['bar-website', 'website-cost', 'google-maps'],
  'coffee-shops': ['coffee-shop-website', 'website-cost', 'digital-menu'],
}

const pick = (live: Article[], groups: string[]) =>
  groups.map(g => live.find(a => a.group === g)).filter((a): a is Article => Boolean(a))

/**
 * Three articles to read next. `live` holds the live articles in the article's
 * own language, newest first. Articles without a list of their own (e.g.
 * written in the admin) get the newest from the same sector.
 */
export function relatedArticles(a: Article, live: Article[]): Article[] {
  const others = live.filter(x => x.id !== a.id)
  const listed = pick(others, RELATED[a.group] ?? [])
  const rest = others.filter(x => !listed.includes(x))
  return [...listed, ...rest.filter(x => x.sector === a.sector), ...rest.filter(x => x.sector !== a.sector)].slice(0, 3)
}

export const hasGuides = (sector: SectorKey) => Boolean(GUIDES[sector])

export function guidesFor(sector: SectorKey, live: Article[]): Article[] {
  return pick(live, GUIDES[sector] ?? [])
}
