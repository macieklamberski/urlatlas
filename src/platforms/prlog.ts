import { prlog as feeds } from '../tables/feeds/prlog.js'
import { hosts, prlog as pages } from '../tables/pages/prlog.js'
import { definePlatform } from '../utils/platforms.js'

export const prlog = definePlatform({
  hosts,
  feeds,
  pages,
})
