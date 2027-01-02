import { growstuff as feeds } from '../tables/feeds/growstuff.js'
import { hosts, growstuff as pages } from '../tables/pages/growstuff.js'
import { definePlatform } from '../utils/platforms.js'

export const growstuff = definePlatform({
  hosts,
  feeds,
  pages,
})
