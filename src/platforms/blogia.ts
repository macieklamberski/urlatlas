import { blogia as feeds } from '../tables/feeds/blogia.js'
import { hosts, blogia as pages } from '../tables/pages/blogia.js'
import { definePlatform } from '../utils/platforms.js'

export const blogia = definePlatform({
  hosts,
  feeds,
  pages,
})
