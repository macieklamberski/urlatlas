import { blogHu as feeds } from '../feeds/blogHu.js'
import { hosts, blogHu as pages } from '../pages/blogHu.js'
import { definePlatform } from '../utils/platforms.js'

export const blogHu = definePlatform({
  hosts,
  feeds,
  pages,
})
