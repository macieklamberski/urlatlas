import { seesaa as feeds } from '../tables/feeds/seesaa.js'
import { hosts, seesaa as pages } from '../tables/pages/seesaa.js'
import { definePlatform } from '../utils/platforms.js'

export const seesaa = definePlatform({
  hosts,
  feeds,
  pages,
})
