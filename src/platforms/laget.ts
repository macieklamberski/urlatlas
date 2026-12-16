import { laget as feeds } from '../feeds/laget.js'
import { hosts, laget as pages } from '../pages/laget.js'
import { definePlatform } from '../utils/platforms.js'

export const laget = definePlatform({
  hosts,
  feeds,
  pages,
})
