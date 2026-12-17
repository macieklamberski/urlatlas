import { simplecast as feeds } from '../feeds/simplecast.js'
import { hosts, simplecast as pages } from '../pages/simplecast.js'
import { definePlatform } from '../utils/platforms.js'

export const simplecast = definePlatform({
  hosts,
  feeds,
  pages,
})
