import { funkwhale as feeds } from '../feeds/funkwhale.js'
import { funkwhale as pages } from '../pages/funkwhale.js'
import { definePlatform } from '../utils/platforms.js'

export const funkwhale = definePlatform({
  feeds,
  pages,
})
