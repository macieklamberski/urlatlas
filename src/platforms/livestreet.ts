import { livestreet as feeds } from '../tables/feeds/livestreet.js'
import { livestreet as pages } from '../tables/pages/livestreet.js'
import { definePlatform } from '../utils/platforms.js'

export const livestreet = definePlatform({
  feeds,
  pages,
})
