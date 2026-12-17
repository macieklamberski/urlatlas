import { stackExchange as feeds } from '../feeds/stackExchange.js'
import { hosts, stackExchange as pages, sorts } from '../pages/stackExchange.js'
import { definePlatform } from '../utils/platforms.js'

export const stackExchange = definePlatform({
  hosts,
  feeds,
  pages,
  values: { sort: sorts },
})
