import { feedpress as feeds } from '../tables/feeds/feedpress.js'
import { hosts, feedpress as pages } from '../tables/pages/feedpress.js'
import { definePlatform } from '../utils/platforms.js'

export const feedpress = definePlatform({
  hosts,
  feeds,
  pages,
})
