import { openedition as feeds } from '../tables/feeds/openedition.js'
import { hosts, openedition as pages } from '../tables/pages/openedition.js'
import { definePlatform } from '../utils/platforms.js'

export const openedition = definePlatform({
  hosts,
  feeds,
  pages,
})
