import { statuspage as feeds } from '../feeds/statuspage.js'
import { hosts, statuspage as pages } from '../pages/statuspage.js'
import { definePlatform } from '../utils/platforms.js'

export const statuspage = definePlatform({
  hosts,
  feeds,
  pages,
})
