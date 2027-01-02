import { elgg as feeds } from '../tables/feeds/elgg.js'
import { elgg as pages } from '../tables/pages/elgg.js'
import { definePlatform } from '../utils/platforms.js'

export const elgg = definePlatform({
  feeds,
  pages,
})
