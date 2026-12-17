import { redcircle as feeds } from '../feeds/redcircle.js'
import { hosts, redcircle as pages } from '../pages/redcircle.js'
import { definePlatform } from '../utils/platforms.js'

export const redcircle = definePlatform({
  hosts,
  feeds,
  pages,
})
