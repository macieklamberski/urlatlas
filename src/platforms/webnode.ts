import { webnode as feeds } from '../tables/feeds/webnode.js'
import { hosts, webnode as pages } from '../tables/pages/webnode.js'
import { definePlatform } from '../utils/platforms.js'

export const webnode = definePlatform({
  hosts,
  feeds,
  pages,
})
