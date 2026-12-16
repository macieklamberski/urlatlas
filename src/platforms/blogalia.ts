import { blogalia as feeds } from '../feeds/blogalia.js'
import { hosts, blogalia as pages } from '../pages/blogalia.js'
import { definePlatform } from '../utils/platforms.js'

export const blogalia = definePlatform({
  hosts,
  feeds,
  pages,
})
