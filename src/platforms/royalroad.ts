import { royalroad as feeds } from '../tables/feeds/royalroad.js'
import { hosts, royalroad as pages } from '../tables/pages/royalroad.js'
import { definePlatform } from '../utils/platforms.js'

export const royalroad = definePlatform({
  hosts,
  feeds,
  pages,
})
