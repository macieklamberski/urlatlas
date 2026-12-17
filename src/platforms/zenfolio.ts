import { zenfolio as feeds } from '../feeds/zenfolio.js'
import { hosts, zenfolio as pages } from '../pages/zenfolio.js'
import { definePlatform } from '../utils/platforms.js'

export const zenfolio = definePlatform({
  hosts,
  feeds,
  pages,
})
