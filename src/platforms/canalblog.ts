import { canalblog as feeds } from '../tables/feeds/canalblog.js'
import { hosts, canalblog as pages } from '../tables/pages/canalblog.js'
import { definePlatform } from '../utils/platforms.js'

export const canalblog = definePlatform({
  hosts,
  feeds,
  pages,
})
