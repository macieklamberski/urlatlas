import { skycms as feeds } from '../feeds/skycms.js'
import { skycms as pages } from '../pages/skycms.js'
import { definePlatform } from '../utils/platforms.js'

export const skycms = definePlatform({
  feeds,
  pages,
})
