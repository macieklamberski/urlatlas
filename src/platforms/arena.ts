import { arena as feeds } from '../feeds/arena.js'
import { hosts, arena as pages } from '../pages/arena.js'
import { definePlatform } from '../utils/platforms.js'

export const arena = definePlatform({
  hosts,
  feeds,
  pages,
})
