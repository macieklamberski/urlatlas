import { tradevenue as feeds } from '../tables/feeds/tradevenue.js'
import { hosts, tradevenue as pages } from '../tables/pages/tradevenue.js'
import { definePlatform } from '../utils/platforms.js'

export const tradevenue = definePlatform({
  hosts,
  feeds,
  pages,
})
