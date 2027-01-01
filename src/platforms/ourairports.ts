import { ourairports as feeds } from '../tables/feeds/ourairports.js'
import { ourairports as pages } from '../tables/pages/ourairports.js'
import { definePlatform } from '../utils/platforms.js'

export const ourairports = definePlatform({
  feeds,
  pages,
})
