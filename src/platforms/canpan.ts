import { canpan as feeds } from '../tables/feeds/canpan.js'
import { hosts, canpan as pages } from '../tables/pages/canpan.js'
import { definePlatform } from '../utils/platforms.js'

export const canpan = definePlatform({
  hosts,
  feeds,
  pages,
})
