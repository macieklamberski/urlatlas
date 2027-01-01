import { mathnet as feeds } from '../tables/feeds/mathnet.js'
import { hosts, mathnet as pages } from '../tables/pages/mathnet.js'
import { definePlatform } from '../utils/platforms.js'

export const mathnet = definePlatform({
  hosts,
  feeds,
  pages,
})
