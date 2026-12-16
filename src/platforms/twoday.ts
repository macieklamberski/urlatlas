import { twoday as feeds } from '../feeds/twoday.js'
import { hosts, twoday as pages } from '../pages/twoday.js'
import { definePlatform } from '../utils/platforms.js'

export const twoday = definePlatform({
  hosts,
  feeds,
  pages,
})
