import { reformal as feeds } from '../tables/feeds/reformal.js'
import { hosts, reformal as pages } from '../tables/pages/reformal.js'
import { definePlatform } from '../utils/platforms.js'

export const reformal = definePlatform({
  hosts,
  feeds,
  pages,
})
