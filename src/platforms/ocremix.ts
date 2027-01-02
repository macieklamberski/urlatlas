import { ocremix as feeds } from '../tables/feeds/ocremix.js'
import { hosts, ocremix as pages } from '../tables/pages/ocremix.js'
import { definePlatform } from '../utils/platforms.js'

export const ocremix = definePlatform({
  hosts,
  feeds,
  pages,
})
