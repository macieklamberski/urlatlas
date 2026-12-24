import { overblog as feeds } from '../tables/feeds/overblog.js'
import { hosts, overblog as pages } from '../tables/pages/overblog.js'
import { definePlatform } from '../utils/platforms.js'

export const overblog = definePlatform({
  hosts,
  feeds,
  pages,
})
