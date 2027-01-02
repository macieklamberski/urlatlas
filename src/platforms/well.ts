import { well as feeds } from '../tables/feeds/well.js'
import { hosts, well as pages } from '../tables/pages/well.js'
import { definePlatform } from '../utils/platforms.js'

export const well = definePlatform({
  hosts,
  feeds,
  pages,
})
