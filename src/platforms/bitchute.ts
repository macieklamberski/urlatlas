import { bitchute as feeds } from '../feeds/bitchute.js'
import { hosts, bitchute as pages } from '../pages/bitchute.js'
import { definePlatform } from '../utils/platforms.js'

export const bitchute = definePlatform({
  hosts,
  feeds,
  pages,
})
