import { blogengine as feeds } from '../tables/feeds/blogengine.js'
import { blogengine as pages } from '../tables/pages/blogengine.js'
import { definePlatform } from '../utils/platforms.js'

export const blogengine = definePlatform({
  feeds,
  pages,
})
