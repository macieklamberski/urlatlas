import { geoblog as feeds } from '../tables/feeds/geoblog.js'
import { hosts, geoblog as pages } from '../tables/pages/geoblog.js'
import { definePlatform } from '../utils/platforms.js'

export const geoblog = definePlatform({
  hosts,
  feeds,
  pages,
})
