import { meneame as feeds } from '../tables/feeds/meneame.js'
import { hosts, meneame as pages } from '../tables/pages/meneame.js'
import { definePlatform } from '../utils/platforms.js'

export const meneame = definePlatform({
  hosts,
  feeds,
  pages,
})
