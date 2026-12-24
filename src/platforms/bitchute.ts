import { bitchute as feeds } from '../tables/feeds/bitchute.js'
import { hosts, bitchute as pages } from '../tables/pages/bitchute.js'
import { definePlatform } from '../utils/platforms.js'

export const bitchute = definePlatform({
  hosts,
  feeds,
  pages,
})
