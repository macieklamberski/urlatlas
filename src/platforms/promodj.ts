import { promodj as feeds } from '../tables/feeds/promodj.js'
import { hosts, promodj as pages } from '../tables/pages/promodj.js'
import { definePlatform } from '../utils/platforms.js'

export const promodj = definePlatform({
  hosts,
  feeds,
  pages,
})
