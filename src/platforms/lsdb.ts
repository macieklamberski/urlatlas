import { lsdb as feeds } from '../tables/feeds/lsdb.js'
import { hosts, lsdb as pages } from '../tables/pages/lsdb.js'
import { definePlatform } from '../utils/platforms.js'

export const lsdb = definePlatform({
  hosts,
  feeds,
  pages,
})
