import { smeBlog as feeds } from '../tables/feeds/smeBlog.js'
import { hosts, smeBlog as pages } from '../tables/pages/smeBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const smeBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
