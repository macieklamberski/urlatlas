import { promodj as feeds } from '../feeds/promodj.js'
import { hosts, promodj as pages } from '../pages/promodj.js'
import { definePlatform } from '../utils/platforms.js'

export const promodj = definePlatform({
  hosts,
  feeds,
  pages,
})
