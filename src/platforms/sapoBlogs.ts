import { sapoBlogs as feeds } from '../tables/feeds/sapoBlogs.js'
import { hosts, sapoBlogs as pages } from '../tables/pages/sapoBlogs.js'
import { definePlatform } from '../utils/platforms.js'

/** @deprecated SAPO Blogs closed and answers 410 on every page. */
export const sapoBlogs = definePlatform({
  hosts,
  feeds,
  pages,
})
