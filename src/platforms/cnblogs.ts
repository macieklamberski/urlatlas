import { cnblogs as feeds } from '../feeds/cnblogs.js'
import { hosts, cnblogs as pages } from '../pages/cnblogs.js'
import { definePlatform } from '../utils/platforms.js'

export const cnblogs = definePlatform({
  hosts,
  feeds,
  pages,
})
