import { toonpool as feeds } from '../tables/feeds/toonpool.js'
import { hosts, toonpool as pages } from '../tables/pages/toonpool.js'
import { definePlatform } from '../utils/platforms.js'

export const toonpool = definePlatform({
  hosts,
  feeds,
  pages,
})
