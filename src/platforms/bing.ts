import { bing as feeds } from '../tables/feeds/bing.js'
import { hosts, bing as pages } from '../tables/pages/bing.js'
import { definePlatform } from '../utils/platforms.js'

export const bing = definePlatform({
  hosts,
  feeds,
  pages,
})
