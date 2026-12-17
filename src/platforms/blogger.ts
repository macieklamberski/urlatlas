import { blogger as feeds } from '../feeds/blogger.js'
import { hosts, blogger as pages, bloggerSites as sites } from '../pages/blogger.js'
import { definePlatform } from '../utils/platforms.js'

export const blogger = definePlatform({
  hosts,
  feeds,
  sites,
  pages,
})
