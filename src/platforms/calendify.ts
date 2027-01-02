import { calendify as feeds } from '../tables/feeds/calendify.js'
import { hosts, calendify as pages } from '../tables/pages/calendify.js'
import { definePlatform } from '../utils/platforms.js'

export const calendify = definePlatform({
  hosts,
  feeds,
  pages,
})
