import { behance as feeds } from '../tables/feeds/behance.js'
import { hosts, behance as pages } from '../tables/pages/behance.js'
import { definePlatform } from '../utils/platforms.js'

export const behance = definePlatform({
  hosts,
  feeds,
  pages,
})
