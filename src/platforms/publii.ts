import { publii as feeds } from '../tables/feeds/publii.js'
import { publii as pages } from '../tables/pages/publii.js'
import { definePlatform } from '../utils/platforms.js'

export const publii = definePlatform({
  feeds,
  pages,
})
