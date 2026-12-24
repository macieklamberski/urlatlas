import { arena as feeds } from '../tables/feeds/arena.js'
import { hosts, arena as pages } from '../tables/pages/arena.js'
import { definePlatform } from '../utils/platforms.js'

export const arena = definePlatform({
  hosts,
  feeds,
  pages,
})
