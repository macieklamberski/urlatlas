import { prlog as feeds } from '../feeds/prlog.js'
import { hosts, prlog as pages } from '../pages/prlog.js'
import { definePlatform } from '../utils/platforms.js'

export const prlog = definePlatform({
  hosts,
  feeds,
  pages,
})
