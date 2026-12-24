import { captivate as feeds } from '../tables/feeds/captivate.js'
import { hosts, captivate as pages } from '../tables/pages/captivate.js'
import { definePlatform } from '../utils/platforms.js'

export const captivate = definePlatform({
  hosts,
  feeds,
  pages,
})
