import { launchpad as feeds } from '../tables/feeds/launchpad.js'
import { hosts, launchpad as pages } from '../tables/pages/launchpad.js'
import { definePlatform } from '../utils/platforms.js'

export const launchpad = definePlatform({
  hosts,
  feeds,
  pages,
})
