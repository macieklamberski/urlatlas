import { rakutenBlog as feeds } from '../feeds/rakutenBlog.js'
import { hosts, rakutenBlog as pages } from '../pages/rakutenBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const rakutenBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
