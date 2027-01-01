import { bloggen as feeds } from '../tables/feeds/bloggen.js'
import { bloggen as pages } from '../tables/pages/bloggen.js'
import { definePlatform } from '../utils/platforms.js'

export const bloggen = definePlatform({
  feeds,
  pages,
})
