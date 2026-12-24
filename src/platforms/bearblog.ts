import { bearblog as feeds } from '../tables/feeds/bearblog.js'
import { hosts, bearblog as pages } from '../tables/pages/bearblog.js'
import { definePlatform } from '../utils/platforms.js'

export const bearblog = definePlatform({
  hosts,
  feeds,
  pages,
})
