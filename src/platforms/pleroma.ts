import { pleroma as feeds } from '../feeds/pleroma.js'
import { pleroma as pages } from '../pages/pleroma.js'
import { definePlatform } from '../utils/platforms.js'

export const pleroma = definePlatform({
  feeds,
  pages,
})
