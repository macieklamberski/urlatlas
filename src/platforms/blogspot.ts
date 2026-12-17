import { blogspot as feeds } from '../feeds/blogspot.js'
import { hosts, blogspot as pages, blogspotSites as sites } from '../pages/blogspot.js'
import { definePlatform } from '../utils/platforms.js'

export const blogspot = definePlatform({
  hosts,
  feeds,
  sites,
  pages,
})
