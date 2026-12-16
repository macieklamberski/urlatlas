import { fluxbb as feeds } from '../feeds/fluxbb.js'
import { fluxbb as pages } from '../pages/fluxbb.js'
import { definePlatform } from '../utils/platforms.js'

export const fluxbb = definePlatform({
  feeds,
  pages,
})
