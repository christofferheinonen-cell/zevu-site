import type { Article } from '../types'
import { restaurantWebsite } from './restaurant-website'
import { googleMaps } from './google-maps'
import { digitalMenu } from './digital-menu'
import { coffeeShopWebsite } from './coffee-shop-website'
import { barWebsite } from './bar-website'
import { websiteCost } from './website-cost'
import { allergenMenu } from './allergen-menu'
import { directBookings } from './direct-bookings'
import { hiringWebDesigner } from './hiring-web-designer'
import { lowSeason } from './low-season'
import { emptyWeekdays } from './empty-weekdays'
import { notOnGoogleMaps } from './not-on-google-maps'
import { googleReviews } from './google-reviews'
import { noShows } from './no-shows'
import { moreCustomers } from './more-customers'
import { attractTourists } from './attract-tourists'
import { onlineBookings } from './online-bookings'
import { deliveryCommissions } from './delivery-commissions'
import { instagramBookings } from './instagram-bookings'
import { badReview } from './bad-review'
import { barCustomers } from './bar-customers'
import { coffeeShopCustomers } from './coffee-shop-customers'
import { chatgptRecommendations } from './chatgpt-recommendations'
import { restaurantOpening } from './restaurant-opening'
import { restaurantEvents } from './restaurant-events'
import { averageSpend } from './average-spend'
import { competeWithChains } from './compete-with-chains'
import { giftCards } from './gift-cards'
import { groupBookings } from './group-bookings'
import { valentinesDay } from './valentines-day'
import { websiteNoCustomers } from './website-no-customers'
import { restaurantAdvertising } from './restaurant-advertising'
import { restaurantPromotions } from './restaurant-promotions'
import { restaurantRegulars } from './restaurant-regulars'
import { foodPhotos } from './food-photos'
import { whatsappBookings } from './whatsapp-bookings'
import { tripadvisor } from './tripadvisor'
import { menuTranslation } from './menu-translation'
import { restaurantTerrace } from './restaurant-terrace'

/** Articles shipped with the code. Each file exports one EN + ES pair. */
export const SEED_ARTICLES: Article[] = [
  ...restaurantWebsite,
  ...googleMaps,
  ...digitalMenu,
  ...coffeeShopWebsite,
  ...barWebsite,
  ...websiteCost,
  ...allergenMenu,
  ...directBookings,
  ...hiringWebDesigner,
  ...lowSeason,
  ...emptyWeekdays,
  ...notOnGoogleMaps,
  ...googleReviews,
  ...noShows,
  ...moreCustomers,
  ...attractTourists,
  ...onlineBookings,
  ...deliveryCommissions,
  ...instagramBookings,
  ...badReview,
  ...barCustomers,
  ...coffeeShopCustomers,
  ...chatgptRecommendations,
  ...restaurantOpening,
  ...restaurantEvents,
  ...averageSpend,
  ...competeWithChains,
  ...giftCards,
  ...groupBookings,
  ...valentinesDay,
  ...websiteNoCustomers,
  ...restaurantAdvertising,
  ...restaurantPromotions,
  ...restaurantRegulars,
  ...foodPhotos,
  ...whatsappBookings,
  ...tripadvisor,
  ...menuTranslation,
  ...restaurantTerrace,
]
