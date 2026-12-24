import { bloggerDe as feeds } from '../tables/feeds/bloggerDe.js'
import { hosts, bloggerDe as pages } from '../tables/pages/bloggerDe.js'
import { definePlatform } from '../utils/platforms.js'

export const bloggerDe = definePlatform({
  hosts,
  feeds,
  pages,
})
