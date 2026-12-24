import { jellypod as feeds } from '../tables/feeds/jellypod.js'
import { hosts, jellypod as pages } from '../tables/pages/jellypod.js'
import { definePlatform } from '../utils/platforms.js'

export const jellypod = definePlatform({
  hosts,
  feeds,
  pages,
})
