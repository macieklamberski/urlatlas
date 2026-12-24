import { blogalia as feeds } from '../tables/feeds/blogalia.js'
import { hosts, blogalia as pages } from '../tables/pages/blogalia.js'
import { definePlatform } from '../utils/platforms.js'

export const blogalia = definePlatform({
  hosts,
  feeds,
  pages,
})
