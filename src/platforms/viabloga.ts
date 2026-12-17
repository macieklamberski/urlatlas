import { viabloga as feeds } from '../feeds/viabloga.js'
import { hosts, viabloga as pages } from '../pages/viabloga.js'
import { definePlatform } from '../utils/platforms.js'

export const viabloga = definePlatform({
  hosts,
  feeds,
  pages,
})
