import { blogHu as feeds } from '../tables/feeds/blogHu.js'
import { hosts, blogHu as pages } from '../tables/pages/blogHu.js'
import { definePlatform } from '../utils/platforms.js'

export const blogHu = definePlatform({
  hosts,
  feeds,
  pages,
})
