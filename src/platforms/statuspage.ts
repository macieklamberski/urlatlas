import { statuspage as feeds } from '../tables/feeds/statuspage.js'
import { hosts, statuspage as pages } from '../tables/pages/statuspage.js'
import { definePlatform } from '../utils/platforms.js'

export const statuspage = definePlatform({
  hosts,
  feeds,
  pages,
})
