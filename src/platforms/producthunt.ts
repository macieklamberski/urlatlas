import { producthunt as feeds } from '../tables/feeds/producthunt.js'
import { hosts, producthunt as pages } from '../tables/pages/producthunt.js'
import { definePlatform } from '../utils/platforms.js'

export const producthunt = definePlatform({
  hosts,
  feeds,
  pages,
})
