import { smf as feeds } from '../feeds/smf.js'
import { smf as pages } from '../pages/smf.js'
import { definePlatform } from '../utils/platforms.js'

export const smf = definePlatform({
  feeds,
  pages,
})
