import { klab as feeds } from '../tables/feeds/klab.js'
import { hosts, klab as pages } from '../tables/pages/klab.js'
import { definePlatform } from '../utils/platforms.js'

export const klab = definePlatform({
  hosts,
  feeds,
  pages,
})
