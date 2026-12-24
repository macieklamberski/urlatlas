import { laget as feeds } from '../tables/feeds/laget.js'
import { hosts, laget as pages } from '../tables/pages/laget.js'
import { definePlatform } from '../utils/platforms.js'

export const laget = definePlatform({
  hosts,
  feeds,
  pages,
})
