import { sourcehut as feeds } from '../tables/feeds/sourcehut.js'
import { hosts, sourcehut as pages } from '../tables/pages/sourcehut.js'
import { definePlatform } from '../utils/platforms.js'

export const sourcehut = definePlatform({
  hosts,
  feeds,
  pages,
})
