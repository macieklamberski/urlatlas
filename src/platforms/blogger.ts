import { blogger as feeds } from '../tables/feeds/blogger.js'
import { hosts, blogger as pages, bloggerSites as sites } from '../tables/pages/blogger.js'
import { definePlatform } from '../utils/platforms.js'

export const blogger = definePlatform({
  hosts,
  feeds,
  sites,
  pages,
})
