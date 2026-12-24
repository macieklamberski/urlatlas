import { sportsregions as feeds } from '../tables/feeds/sportsregions.js'
import { hosts, sportsregions as pages } from '../tables/pages/sportsregions.js'
import { definePlatform } from '../utils/platforms.js'

export const sportsregions = definePlatform({
  hosts,
  feeds,
  pages,
})
