import { hatenaFotolife as feeds } from '../tables/feeds/hatenaFotolife.js'
import { hosts, hatenaFotolife as pages } from '../tables/pages/hatenaFotolife.js'
import { definePlatform } from '../utils/platforms.js'

export const hatenaFotolife = definePlatform({
  hosts,
  feeds,
  pages,
})
