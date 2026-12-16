import { shopify as feeds } from '../feeds/shopify.js'
import { hosts, shopify as pages } from '../pages/shopify.js'
import { definePlatform } from '../utils/platforms.js'

export const shopify = definePlatform({
  hosts,
  feeds,
  pages,
})
