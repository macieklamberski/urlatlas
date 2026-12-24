import { shopserve as feeds } from '../tables/feeds/shopserve.js'
import { shopserve as pages } from '../tables/pages/shopserve.js'
import { definePlatform } from '../utils/platforms.js'

export const shopserve = definePlatform({
  feeds,
  pages,
})
