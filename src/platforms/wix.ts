import { wix as feeds } from '../tables/feeds/wix.js'
import { hosts, wix as pages } from '../tables/pages/wix.js'
import { definePlatform } from '../utils/platforms.js'

export const wix = definePlatform({
  hosts,
  feeds,
  pages,
})
