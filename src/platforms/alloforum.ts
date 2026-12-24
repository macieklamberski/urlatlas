import { alloforum as feeds } from '../tables/feeds/alloforum.js'
import { hosts, alloforum as pages } from '../tables/pages/alloforum.js'
import { definePlatform } from '../utils/platforms.js'

export const alloforum = definePlatform({
  hosts,
  feeds,
  pages,
})
