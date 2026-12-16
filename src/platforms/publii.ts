import { publii as feeds } from '../feeds/publii.js'
import { publii as pages } from '../pages/publii.js'
import { definePlatform } from '../utils/platforms.js'

export const publii = definePlatform({
  feeds,
  pages,
})
