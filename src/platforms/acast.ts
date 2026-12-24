import { acast as feeds } from '../tables/feeds/acast.js'
import { hosts, acast as pages } from '../tables/pages/acast.js'
import { definePlatform } from '../utils/platforms.js'

export const acast = definePlatform({
  hosts,
  feeds,
  pages,
})
