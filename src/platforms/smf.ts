import { smf as feeds } from '../tables/feeds/smf.js'
import { smf as pages } from '../tables/pages/smf.js'
import { definePlatform } from '../utils/platforms.js'

export const smf = definePlatform({
  feeds,
  pages,
})
