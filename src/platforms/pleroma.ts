import { pleroma as feeds } from '../tables/feeds/pleroma.js'
import { pleroma as pages } from '../tables/pages/pleroma.js'
import { definePlatform } from '../utils/platforms.js'

export const pleroma = definePlatform({
  feeds,
  pages,
})
