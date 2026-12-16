import { naverBlog as feeds } from '../feeds/naverBlog.js'
import { hosts, naverBlog as pages } from '../pages/naverBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const naverBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
