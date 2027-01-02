import { aps as feeds } from '../tables/feeds/aps.js'
import { hosts, aps as pages } from '../tables/pages/aps.js'
import { definePlatform } from '../utils/platforms.js'

export const aps = definePlatform({
  hosts,
  feeds,
  pages,
})
