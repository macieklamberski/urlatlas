import { blogmn as feeds } from '../tables/feeds/blogmn.js'
import { hosts, blogmn as pages } from '../tables/pages/blogmn.js'
import { definePlatform } from '../utils/platforms.js'

export const blogmn = definePlatform({
  hosts,
  feeds,
  pages,
})
