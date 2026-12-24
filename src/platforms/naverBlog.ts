import { naverBlog as feeds } from '../tables/feeds/naverBlog.js'
import { hosts, naverBlog as pages } from '../tables/pages/naverBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const naverBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
