import { purot as feeds } from '../tables/feeds/purot.js'
import { hosts, purot as pages } from '../tables/pages/purot.js'
import { definePlatform } from '../utils/platforms.js'

export const purot = definePlatform({
  hosts,
  feeds,
  pages,
})
