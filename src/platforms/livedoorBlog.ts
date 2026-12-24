import { livedoorBlog as feeds } from '../tables/feeds/livedoorBlog.js'
import { hosts, livedoorBlog as pages } from '../tables/pages/livedoorBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const livedoorBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
