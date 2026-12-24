import { fc2 as feeds } from '../tables/feeds/fc2.js'
import { hosts, fc2 as pages } from '../tables/pages/fc2.js'
import { definePlatform } from '../utils/platforms.js'

export const fc2 = definePlatform({
  hosts,
  feeds,
  pages,
})
