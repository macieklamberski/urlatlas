import { firstory as feeds } from '../tables/feeds/firstory.js'
import { hosts, firstory as pages } from '../tables/pages/firstory.js'
import { definePlatform } from '../utils/platforms.js'

export const firstory = definePlatform({
  hosts,
  feeds,
  pages,
})
