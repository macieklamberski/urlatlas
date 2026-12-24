import { skycms as feeds } from '../tables/feeds/skycms.js'
import { skycms as pages } from '../tables/pages/skycms.js'
import { definePlatform } from '../utils/platforms.js'

export const skycms = definePlatform({
  feeds,
  pages,
})
