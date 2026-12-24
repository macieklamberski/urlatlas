import { pchome as feeds } from '../tables/feeds/pchome.js'
import { hosts, pchome as pages } from '../tables/pages/pchome.js'
import { definePlatform } from '../utils/platforms.js'

export const pchome = definePlatform({
  hosts,
  feeds,
  pages,
})
