import { twoday as feeds } from '../tables/feeds/twoday.js'
import { hosts, twoday as pages } from '../tables/pages/twoday.js'
import { definePlatform } from '../utils/platforms.js'

export const twoday = definePlatform({
  hosts,
  feeds,
  pages,
})
