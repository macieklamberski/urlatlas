import { canpan as feeds } from '../feeds/canpan.js'
import { hosts, canpan as pages } from '../pages/canpan.js'
import { definePlatform } from '../utils/platforms.js'

export const canpan = definePlatform({
  hosts,
  feeds,
  pages,
})
