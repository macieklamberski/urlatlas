import { ghost as feeds } from '../tables/feeds/ghost.js'
import { hosts, ghost as pages } from '../tables/pages/ghost.js'
import { definePlatform } from '../utils/platforms.js'

export const ghost = definePlatform({
  hosts,
  feeds,
  pages,
})
