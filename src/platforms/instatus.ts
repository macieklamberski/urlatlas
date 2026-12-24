import { instatus as feeds } from '../tables/feeds/instatus.js'
import { hosts, instatus as pages } from '../tables/pages/instatus.js'
import { definePlatform } from '../utils/platforms.js'

export const instatus = definePlatform({
  hosts,
  feeds,
  pages,
})
