import { everything2 as feeds } from '../tables/feeds/everything2.js'
import { hosts, everything2 as pages } from '../tables/pages/everything2.js'
import { definePlatform } from '../utils/platforms.js'

export const everything2 = definePlatform({
  hosts,
  feeds,
  pages,
})
