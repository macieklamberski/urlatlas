import { activerain as feeds } from '../tables/feeds/activerain.js'
import { hosts, activerain as pages } from '../tables/pages/activerain.js'
import { definePlatform } from '../utils/platforms.js'

export const activerain = definePlatform({
  hosts,
  feeds,
  pages,
})
