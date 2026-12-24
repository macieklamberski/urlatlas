import { chambermaster as feeds } from '../tables/feeds/chambermaster.js'
import { hosts, chambermaster as pages } from '../tables/pages/chambermaster.js'
import { definePlatform } from '../utils/platforms.js'

export const chambermaster = definePlatform({
  hosts,
  feeds,
  pages,
})
