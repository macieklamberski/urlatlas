import { svbtle as feeds } from '../tables/feeds/svbtle.js'
import { hosts, svbtle as pages } from '../tables/pages/svbtle.js'
import { definePlatform } from '../utils/platforms.js'

export const svbtle = definePlatform({
  hosts,
  feeds,
  pages,
})
