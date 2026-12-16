import { webnode as feeds } from '../feeds/webnode.js'
import { hosts, webnode as pages } from '../pages/webnode.js'
import { definePlatform } from '../utils/platforms.js'

export const webnode = definePlatform({
  hosts,
  feeds,
  pages,
})
