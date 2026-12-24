import { simplecast as feeds } from '../tables/feeds/simplecast.js'
import { hosts, simplecast as pages } from '../tables/pages/simplecast.js'
import { definePlatform } from '../utils/platforms.js'

export const simplecast = definePlatform({
  hosts,
  feeds,
  pages,
})
