import { jimdo as feeds } from '../feeds/jimdo.js'
import { hosts, jimdo as pages } from '../pages/jimdo.js'
import { definePlatform } from '../utils/platforms.js'

export const jimdo = definePlatform({
  hosts,
  feeds,
  pages,
})
