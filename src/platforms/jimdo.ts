import { jimdo as feeds } from '../tables/feeds/jimdo.js'
import { hosts, jimdo as pages } from '../tables/pages/jimdo.js'
import { definePlatform } from '../utils/platforms.js'

export const jimdo = definePlatform({
  hosts,
  feeds,
  pages,
})
