import { civicplus as feeds } from '../tables/feeds/civicplus.js'
import { civicplus as pages } from '../tables/pages/civicplus.js'
import { definePlatform } from '../utils/platforms.js'

export const civicplus = definePlatform({
  feeds,
  pages,
})
