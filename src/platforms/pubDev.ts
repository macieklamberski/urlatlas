import { pubDev as feeds } from '../tables/feeds/pubDev.js'
import { hosts, pubDev as pages } from '../tables/pages/pubDev.js'
import { definePlatform } from '../utils/platforms.js'

export const pubDev = definePlatform({
  hosts,
  feeds,
  pages,
})
