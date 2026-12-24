import { dailymotion as feeds } from '../tables/feeds/dailymotion.js'
import { hosts, dailymotion as pages } from '../tables/pages/dailymotion.js'
import { definePlatform } from '../utils/platforms.js'

export const dailymotion = definePlatform({
  hosts,
  feeds,
  pages,
})
