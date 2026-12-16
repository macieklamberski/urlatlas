import { bloggerDe as feeds } from '../feeds/bloggerDe.js'
import { hosts, bloggerDe as pages } from '../pages/bloggerDe.js'
import { definePlatform } from '../utils/platforms.js'

export const bloggerDe = definePlatform({
  hosts,
  feeds,
  pages,
})
