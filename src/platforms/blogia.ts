import { blogia as feeds } from '../feeds/blogia.js'
import { hosts, blogia as pages } from '../pages/blogia.js'
import { definePlatform } from '../utils/platforms.js'

export const blogia = definePlatform({
  hosts,
  feeds,
  pages,
})
