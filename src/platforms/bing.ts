import { bing as feeds } from '../feeds/bing.js'
import { hosts, bing as pages } from '../pages/bing.js'
import { definePlatform } from '../utils/platforms.js'

export const bing = definePlatform({
  hosts,
  feeds,
  pages,
})
