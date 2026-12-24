import { spip as feeds } from '../tables/feeds/spip.js'
import { spip as pages } from '../tables/pages/spip.js'
import { definePlatform } from '../utils/platforms.js'

export const spip = definePlatform({
  feeds,
  pages,
})
