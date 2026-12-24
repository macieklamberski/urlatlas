import { hearthis as feeds } from '../tables/feeds/hearthis.js'
import { hosts, hearthis as pages } from '../tables/pages/hearthis.js'
import { definePlatform } from '../utils/platforms.js'

export const hearthis = definePlatform({
  hosts,
  feeds,
  pages,
})
