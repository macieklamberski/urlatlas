import { openedition as feeds } from '../feeds/openedition.js'
import { hosts, openedition as pages } from '../pages/openedition.js'
import { definePlatform } from '../utils/platforms.js'

export const openedition = definePlatform({
  hosts,
  feeds,
  pages,
})
