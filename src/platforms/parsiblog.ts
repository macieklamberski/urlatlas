import { parsiblog as feeds } from '../feeds/parsiblog.js'
import { hosts, parsiblog as pages } from '../pages/parsiblog.js'
import { definePlatform } from '../utils/platforms.js'

export const parsiblog = definePlatform({
  hosts,
  feeds,
  pages,
})
