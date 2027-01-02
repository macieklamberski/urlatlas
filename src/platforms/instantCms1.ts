import { instantCms1 as feeds } from '../tables/feeds/instantCms1.js'
import { instantCms1 as pages } from '../tables/pages/instantCms1.js'
import { definePlatform } from '../utils/platforms.js'

export const instantCms1 = definePlatform({
  feeds,
  pages,
})
