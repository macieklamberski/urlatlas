import { seesaa as feeds } from '../feeds/seesaa.js'
import { hosts, seesaa as pages } from '../pages/seesaa.js'
import { definePlatform } from '../utils/platforms.js'

export const seesaa = definePlatform({
  hosts,
  feeds,
  pages,
})
