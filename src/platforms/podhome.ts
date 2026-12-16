import { podhome as feeds } from '../feeds/podhome.js'
import { hosts, podhome as pages } from '../pages/podhome.js'
import { definePlatform } from '../utils/platforms.js'

export const podhome = definePlatform({
  hosts,
  feeds,
  pages,
})
