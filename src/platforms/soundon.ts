import { soundon as feeds } from '../tables/feeds/soundon.js'
import { hosts, soundon as pages } from '../tables/pages/soundon.js'
import { definePlatform } from '../utils/platforms.js'

export const soundon = definePlatform({
  hosts,
  feeds,
  pages,
})
