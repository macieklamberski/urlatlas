import { shinobi as feeds } from '../tables/feeds/shinobi.js'
import { hosts, shinobi as pages } from '../tables/pages/shinobi.js'
import { definePlatform } from '../utils/platforms.js'

export const shinobi = definePlatform({
  hosts,
  feeds,
  pages,
})
