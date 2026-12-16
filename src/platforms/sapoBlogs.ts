import { sapoBlogs as feeds } from '../feeds/sapoBlogs.js'
import { hosts, sapoBlogs as pages } from '../pages/sapoBlogs.js'
import { definePlatform } from '../utils/platforms.js'

export const sapoBlogs = definePlatform({
  hosts,
  feeds,
  pages,
})
