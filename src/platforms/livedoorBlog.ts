import { livedoorBlog as feeds } from '../feeds/livedoorBlog.js'
import { hosts, livedoorBlog as pages } from '../pages/livedoorBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const livedoorBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
