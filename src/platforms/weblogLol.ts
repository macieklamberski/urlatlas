import { weblogLol as feeds } from '../feeds/weblogLol.js'
import { hosts, weblogLol as pages } from '../pages/weblogLol.js'
import { definePlatform } from '../utils/platforms.js'

export const weblogLol = definePlatform({
  hosts,
  feeds,
  pages,
})
