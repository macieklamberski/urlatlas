import { shopserve as feeds } from '../feeds/shopserve.js'
import { shopserve as pages } from '../pages/shopserve.js'
import { definePlatform } from '../utils/platforms.js'

export const shopserve = definePlatform({
  feeds,
  pages,
})
