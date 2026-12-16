import { geoblog as feeds } from '../feeds/geoblog.js'
import { hosts, geoblog as pages } from '../pages/geoblog.js'
import { definePlatform } from '../utils/platforms.js'

export const geoblog = definePlatform({
  hosts,
  feeds,
  pages,
})
