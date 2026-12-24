import { feedburner as feeds } from '../tables/feeds/feedburner.js'
import { hosts, feedburner as pages } from '../tables/pages/feedburner.js'
import { definePlatform } from '../utils/platforms.js'

export const feedburner = definePlatform({
  hosts,
  feeds,
  pages,
})
