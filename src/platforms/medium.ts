import { medium as feeds } from '../tables/feeds/medium.js'
import { hosts, medium as pages } from '../tables/pages/medium.js'
import { definePlatform } from '../utils/platforms.js'

export const medium = definePlatform({
  hosts,
  feeds,
  pages,
})
