import { acast as feeds } from '../feeds/acast.js'
import { hosts, acast as pages } from '../pages/acast.js'
import { definePlatform } from '../utils/platforms.js'

export const acast = definePlatform({
  hosts,
  feeds,
  pages,
})
