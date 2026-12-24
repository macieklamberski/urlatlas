import { nebula as feeds } from '../tables/feeds/nebula.js'
import { hosts, nebula as pages } from '../tables/pages/nebula.js'
import { definePlatform } from '../utils/platforms.js'

export const nebula = definePlatform({
  hosts,
  feeds,
  pages,
})
