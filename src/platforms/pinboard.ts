import { pinboard as feeds } from '../feeds/pinboard.js'
import { hosts, pinboard as pages } from '../pages/pinboard.js'
import { definePlatform } from '../utils/platforms.js'

export const pinboard = definePlatform({
  hosts,
  feeds,
  pages,
})
