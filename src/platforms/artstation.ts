import { artstation as feeds } from '../feeds/artstation.js'
import { hosts, artstation as pages } from '../pages/artstation.js'
import { definePlatform } from '../utils/platforms.js'

export const artstation = definePlatform({
  hosts,
  feeds,
  pages,
})
