import { bloggang as feeds } from '../tables/feeds/bloggang.js'
import { hosts, bloggang as pages } from '../tables/pages/bloggang.js'
import { definePlatform } from '../utils/platforms.js'

export const bloggang = definePlatform({
  hosts,
  feeds,
  pages,
})
