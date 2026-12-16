import { sportsregions as feeds } from '../feeds/sportsregions.js'
import { hosts, sportsregions as pages } from '../pages/sportsregions.js'
import { definePlatform } from '../utils/platforms.js'

export const sportsregions = definePlatform({
  hosts,
  feeds,
  pages,
})
