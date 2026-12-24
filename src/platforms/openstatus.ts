import { openstatus as feeds } from '../tables/feeds/openstatus.js'
import { hosts, openstatus as pages } from '../tables/pages/openstatus.js'
import { definePlatform } from '../utils/platforms.js'

export const openstatus = definePlatform({
  hosts,
  feeds,
  pages,
})
