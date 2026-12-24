import { parsiblog as feeds } from '../tables/feeds/parsiblog.js'
import { hosts, parsiblog as pages } from '../tables/pages/parsiblog.js'
import { definePlatform } from '../utils/platforms.js'

export const parsiblog = definePlatform({
  hosts,
  feeds,
  pages,
})
