import { ning as feeds } from '../tables/feeds/ning.js'
import { hosts, ning as pages } from '../tables/pages/ning.js'
import { definePlatform } from '../utils/platforms.js'

export const ning = definePlatform({
  hosts,
  feeds,
  pages,
})
