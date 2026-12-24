import { fluxbb as feeds } from '../tables/feeds/fluxbb.js'
import { fluxbb as pages } from '../tables/pages/fluxbb.js'
import { definePlatform } from '../utils/platforms.js'

export const fluxbb = definePlatform({
  feeds,
  pages,
})
