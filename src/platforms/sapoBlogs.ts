import { sapoBlogs as feeds } from '../feeds/sapoBlogs.js'
import { hosts, sapoBlogs as pages } from '../pages/sapoBlogs.js'
import { definePlatform } from '../utils/platforms.js'

/** @deprecated SAPO Blogs closed and answers 410 on every page. Removed in the next major. */
export const sapoBlogs = definePlatform({
  hosts,
  feeds,
  pages,
})
