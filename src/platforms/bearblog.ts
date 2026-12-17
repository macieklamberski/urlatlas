import { bearblog as feeds } from '../feeds/bearblog.js'
import { hosts, bearblog as pages } from '../pages/bearblog.js'
import { definePlatform } from '../utils/platforms.js'

export const bearblog = definePlatform({
  hosts,
  feeds,
  pages,
})
