import { publicInbox as feeds } from '../feeds/publicInbox.js'
import { hosts, publicInbox as pages } from '../pages/publicInbox.js'
import { definePlatform } from '../utils/platforms.js'

export const publicInbox = definePlatform({
  hosts,
  feeds,
  pages,
})
