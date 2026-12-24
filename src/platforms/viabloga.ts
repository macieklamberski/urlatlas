import { viabloga as feeds } from '../tables/feeds/viabloga.js'
import { hosts, viabloga as pages } from '../tables/pages/viabloga.js'
import { definePlatform } from '../utils/platforms.js'

export const viabloga = definePlatform({
  hosts,
  feeds,
  pages,
})
