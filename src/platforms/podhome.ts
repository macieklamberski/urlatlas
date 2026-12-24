import { podhome as feeds } from '../tables/feeds/podhome.js'
import { hosts, podhome as pages } from '../tables/pages/podhome.js'
import { definePlatform } from '../utils/platforms.js'

export const podhome = definePlatform({
  hosts,
  feeds,
  pages,
})
