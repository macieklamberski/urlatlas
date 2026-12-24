import { bangumi as feeds } from '../tables/feeds/bangumi.js'
import { hosts, bangumi as pages } from '../tables/pages/bangumi.js'
import { definePlatform } from '../utils/platforms.js'

export const bangumi = definePlatform({
  hosts,
  feeds,
  pages,
})
