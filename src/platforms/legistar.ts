import { legistar as feeds } from '../tables/feeds/legistar.js'
import { hosts, legistar as pages } from '../tables/pages/legistar.js'
import { definePlatform } from '../utils/platforms.js'

export const legistar = definePlatform({
  hosts,
  feeds,
  pages,
})
