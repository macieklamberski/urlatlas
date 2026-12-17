import { snac as feeds } from '../feeds/snac.js'
import { snac as pages } from '../pages/snac.js'
import { definePlatform } from '../utils/platforms.js'

export const snac = definePlatform({
  feeds,
  pages,
})
