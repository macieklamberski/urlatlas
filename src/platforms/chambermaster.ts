import { chambermaster as feeds } from '../feeds/chambermaster.js'
import { hosts, chambermaster as pages } from '../pages/chambermaster.js'
import { definePlatform } from '../utils/platforms.js'

export const chambermaster = definePlatform({
  hosts,
  feeds,
  pages,
})
