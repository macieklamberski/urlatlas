import { canalblog as feeds } from '../feeds/canalblog.js'
import { hosts, canalblog as pages } from '../pages/canalblog.js'
import { definePlatform } from '../utils/platforms.js'

export const canalblog = definePlatform({
  hosts,
  feeds,
  pages,
})
