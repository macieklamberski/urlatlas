import { browserMmorpg as feeds } from '../tables/feeds/browserMmorpg.js'
import { hosts, browserMmorpg as pages } from '../tables/pages/browserMmorpg.js'
import { definePlatform } from '../utils/platforms.js'

export const browserMmorpg = definePlatform({
  hosts,
  feeds,
  pages,
})
