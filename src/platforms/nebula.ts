import { nebula as feeds } from '../feeds/nebula.js'
import { hosts, nebula as pages } from '../pages/nebula.js'
import { definePlatform } from '../utils/platforms.js'

export const nebula = definePlatform({
  hosts,
  feeds,
  pages,
})
