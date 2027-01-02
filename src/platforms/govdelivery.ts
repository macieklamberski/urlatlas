import { govdelivery as feeds } from '../tables/feeds/govdelivery.js'
import { hosts, govdelivery as pages } from '../tables/pages/govdelivery.js'
import { definePlatform } from '../utils/platforms.js'

export const govdelivery = definePlatform({
  hosts,
  feeds,
  pages,
})
