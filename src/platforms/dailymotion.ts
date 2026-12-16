import { dailymotion as feeds } from '../feeds/dailymotion.js'
import { hosts, dailymotion as pages } from '../pages/dailymotion.js'
import { definePlatform } from '../utils/platforms.js'

export const dailymotion = definePlatform({
  hosts,
  feeds,
  pages,
})
