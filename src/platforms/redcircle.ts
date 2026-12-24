import { redcircle as feeds } from '../tables/feeds/redcircle.js'
import { hosts, redcircle as pages } from '../tables/pages/redcircle.js'
import { definePlatform } from '../utils/platforms.js'

export const redcircle = definePlatform({
  hosts,
  feeds,
  pages,
})
