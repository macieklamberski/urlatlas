import { craftisian as feeds } from '../tables/feeds/craftisian.js'
import { hosts, craftisian as pages } from '../tables/pages/craftisian.js'
import { definePlatform } from '../utils/platforms.js'

export const craftisian = definePlatform({
  hosts,
  feeds,
  pages,
})
