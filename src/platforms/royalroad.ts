import { royalroad as feeds } from '../feeds/royalroad.js'
import { hosts, royalroad as pages } from '../pages/royalroad.js'
import { definePlatform } from '../utils/platforms.js'

export const royalroad = definePlatform({
  hosts,
  feeds,
  pages,
})
