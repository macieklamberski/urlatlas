import { artstation as feeds } from '../tables/feeds/artstation.js'
import { hosts, artstation as pages } from '../tables/pages/artstation.js'
import { definePlatform } from '../utils/platforms.js'

export const artstation = definePlatform({
  hosts,
  feeds,
  pages,
})
