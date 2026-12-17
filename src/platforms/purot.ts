import { purot as feeds } from '../feeds/purot.js'
import { hosts, purot as pages } from '../pages/purot.js'
import { definePlatform } from '../utils/platforms.js'

export const purot = definePlatform({
  hosts,
  feeds,
  pages,
})
