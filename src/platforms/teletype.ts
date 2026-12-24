import { teletype as feeds } from '../tables/feeds/teletype.js'
import { hosts, teletype as pages } from '../tables/pages/teletype.js'
import { definePlatform } from '../utils/platforms.js'

export const teletype = definePlatform({
  hosts,
  feeds,
  pages,
})
