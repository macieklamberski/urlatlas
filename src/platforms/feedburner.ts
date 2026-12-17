import { feedburner as feeds } from '../feeds/feedburner.js'
import { hosts, feedburner as pages } from '../pages/feedburner.js'
import { definePlatform } from '../utils/platforms.js'

export const feedburner = definePlatform({
  hosts,
  feeds,
  pages,
})
