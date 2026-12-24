import { cnblogs as feeds } from '../tables/feeds/cnblogs.js'
import { hosts, cnblogs as pages } from '../tables/pages/cnblogs.js'
import { definePlatform } from '../utils/platforms.js'

export const cnblogs = definePlatform({
  hosts,
  feeds,
  pages,
})
