import { overblog as feeds } from '../feeds/overblog.js'
import { hosts, overblog as pages } from '../pages/overblog.js'
import { definePlatform } from '../utils/platforms.js'

export const overblog = definePlatform({
  hosts,
  feeds,
  pages,
})
