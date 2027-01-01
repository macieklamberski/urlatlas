import { nber as feeds } from '../tables/feeds/nber.js'
import { hosts, nber as pages } from '../tables/pages/nber.js'
import { definePlatform } from '../utils/platforms.js'

export const nber = definePlatform({
  hosts,
  feeds,
  pages,
})
