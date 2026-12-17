import { spip as feeds } from '../feeds/spip.js'
import { spip as pages } from '../pages/spip.js'
import { definePlatform } from '../utils/platforms.js'

export const spip = definePlatform({
  feeds,
  pages,
})
