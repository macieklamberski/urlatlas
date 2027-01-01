import { loomji as feeds } from '../tables/feeds/loomji.js'
import { hosts, loomji as pages } from '../tables/pages/loomji.js'
import { definePlatform } from '../utils/platforms.js'

export const loomji = definePlatform({
  hosts,
  feeds,
  pages,
})
