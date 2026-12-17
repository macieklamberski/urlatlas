import { soundon as feeds } from '../feeds/soundon.js'
import { hosts, soundon as pages } from '../pages/soundon.js'
import { definePlatform } from '../utils/platforms.js'

export const soundon = definePlatform({
  hosts,
  feeds,
  pages,
})
