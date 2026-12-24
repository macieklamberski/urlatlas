import { deviantart as feeds } from '../tables/feeds/deviantart.js'
import { hosts, deviantart as pages } from '../tables/pages/deviantart.js'
import { definePlatform } from '../utils/platforms.js'

export const deviantart = definePlatform({
  hosts,
  feeds,
  pages,
  placeholderSites: ['https://www.deviantart.com/'],
})
