import { deviantart as feeds } from '../feeds/deviantart.js'
import { hosts, deviantart as pages } from '../pages/deviantart.js'
import { definePlatform } from '../utils/platforms.js'

export const deviantart = definePlatform({
  hosts,
  feeds,
  pages,
  placeholderSites: ['https://www.deviantart.com/'],
})
