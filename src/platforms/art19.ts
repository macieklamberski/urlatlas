import { art19 as feeds } from '../tables/feeds/art19.js'
import { hosts, art19 as pages } from '../tables/pages/art19.js'
import { definePlatform } from '../utils/platforms.js'

export const art19 = definePlatform({
  hosts,
  feeds,
  pages,
})
