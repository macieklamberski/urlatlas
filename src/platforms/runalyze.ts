import { runalyze as feeds } from '../tables/feeds/runalyze.js'
import { hosts, runalyze as pages } from '../tables/pages/runalyze.js'
import { definePlatform } from '../utils/platforms.js'

export const runalyze = definePlatform({
  hosts,
  feeds,
  pages,
})
