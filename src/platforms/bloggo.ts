import { bloggo as feeds } from '../feeds/bloggo.js'
import { hosts, bloggo as pages } from '../pages/bloggo.js'
import { definePlatform } from '../utils/platforms.js'

export const bloggo = definePlatform({
  hosts,
  feeds,
  pages,
})
