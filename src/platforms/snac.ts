import { snac as feeds } from '../tables/feeds/snac.js'
import { snac as pages } from '../tables/pages/snac.js'
import { definePlatform } from '../utils/platforms.js'

export const snac = definePlatform({
  feeds,
  pages,
})
