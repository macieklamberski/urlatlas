import { weblogLol as feeds } from '../tables/feeds/weblogLol.js'
import { hosts, weblogLol as pages } from '../tables/pages/weblogLol.js'
import { definePlatform } from '../utils/platforms.js'

export const weblogLol = definePlatform({
  hosts,
  feeds,
  pages,
})
