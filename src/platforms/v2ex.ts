import { v2ex as feeds } from '../tables/feeds/v2ex.js'
import { hosts, v2ex as pages } from '../tables/pages/v2ex.js'
import { definePlatform } from '../utils/platforms.js'

export const v2ex = definePlatform({
  hosts,
  feeds,
  pages,
})
