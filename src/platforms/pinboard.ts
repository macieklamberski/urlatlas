import { pinboard as feeds } from '../tables/feeds/pinboard.js'
import { hosts, pinboard as pages } from '../tables/pages/pinboard.js'
import { definePlatform } from '../utils/platforms.js'

export const pinboard = definePlatform({
  hosts,
  feeds,
  pages,
})
