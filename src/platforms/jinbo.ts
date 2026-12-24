import { jinbo as feeds } from '../tables/feeds/jinbo.js'
import { hosts, jinbo as pages } from '../tables/pages/jinbo.js'
import { definePlatform } from '../utils/platforms.js'

export const jinbo = definePlatform({
  hosts,
  feeds,
  pages,
})
