import { zenfolio as feeds } from '../tables/feeds/zenfolio.js'
import { hosts, zenfolio as pages } from '../tables/pages/zenfolio.js'
import { definePlatform } from '../utils/platforms.js'

export const zenfolio = definePlatform({
  hosts,
  feeds,
  pages,
})
