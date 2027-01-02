import { csdb as feeds } from '../tables/feeds/csdb.js'
import { hosts, csdb as pages } from '../tables/pages/csdb.js'
import { definePlatform } from '../utils/platforms.js'

export const csdb = definePlatform({
  hosts,
  feeds,
  pages,
})
