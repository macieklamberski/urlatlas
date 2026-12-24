import { shopify as feeds } from '../tables/feeds/shopify.js'
import { hosts, shopify as pages } from '../tables/pages/shopify.js'
import { definePlatform } from '../utils/platforms.js'

export const shopify = definePlatform({
  hosts,
  feeds,
  pages,
})
