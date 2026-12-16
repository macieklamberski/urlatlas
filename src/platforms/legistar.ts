import { legistar as feeds } from '../feeds/legistar.js'
import { hosts, legistar as pages } from '../pages/legistar.js'
import { definePlatform } from '../utils/platforms.js'

export const legistar = definePlatform({
  hosts,
  feeds,
  pages,
})
