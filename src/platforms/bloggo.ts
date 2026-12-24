import { bloggo as feeds } from '../tables/feeds/bloggo.js'
import { hosts, bloggo as pages } from '../tables/pages/bloggo.js'
import { definePlatform } from '../utils/platforms.js'

export const bloggo = definePlatform({
  hosts,
  feeds,
  pages,
})
