import { forumotion as feeds } from '../feeds/forumotion.js'
import { hosts, forumotion as pages } from '../pages/forumotion.js'
import { definePlatform } from '../utils/platforms.js'

export const forumotion = definePlatform({
  hosts,
  feeds,
  pages,
})
