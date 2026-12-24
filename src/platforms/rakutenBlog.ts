import { rakutenBlog as feeds } from '../tables/feeds/rakutenBlog.js'
import { hosts, rakutenBlog as pages } from '../tables/pages/rakutenBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const rakutenBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
