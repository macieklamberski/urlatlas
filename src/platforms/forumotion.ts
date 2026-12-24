import { forumotion as feeds } from '../tables/feeds/forumotion.js'
import { hosts, forumotion as pages } from '../tables/pages/forumotion.js'
import { definePlatform } from '../utils/platforms.js'

export const forumotion = definePlatform({
  hosts,
  feeds,
  pages,
})
