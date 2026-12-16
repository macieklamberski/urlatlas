import { jellypod as feeds } from '../feeds/jellypod.js'
import { hosts, jellypod as pages } from '../pages/jellypod.js'
import { definePlatform } from '../utils/platforms.js'

export const jellypod = definePlatform({
  hosts,
  feeds,
  pages,
})
