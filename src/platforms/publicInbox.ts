import { publicInbox as feeds } from '../tables/feeds/publicInbox.js'
import { hosts, publicInbox as pages } from '../tables/pages/publicInbox.js'
import { definePlatform } from '../utils/platforms.js'

export const publicInbox = definePlatform({
  hosts,
  feeds,
  pages,
})
