import { funkwhale as feeds } from '../tables/feeds/funkwhale.js'
import { funkwhale as pages } from '../tables/pages/funkwhale.js'
import { definePlatform } from '../utils/platforms.js'

export const funkwhale = definePlatform({
  feeds,
  pages,
})
