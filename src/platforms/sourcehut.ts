import { sourcehut as feeds } from '../feeds/sourcehut.js'
import { hosts, sourcehut as pages } from '../pages/sourcehut.js'
import { definePlatform } from '../utils/platforms.js'

export const sourcehut = definePlatform({
  hosts,
  feeds,
  pages,
})
