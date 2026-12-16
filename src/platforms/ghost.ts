import { ghost as feeds } from '../feeds/ghost.js'
import { hosts, ghost as pages } from '../pages/ghost.js'
import { definePlatform } from '../utils/platforms.js'

export const ghost = definePlatform({
  hosts,
  feeds,
  pages,
})
