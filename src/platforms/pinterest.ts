import { pinterest as feeds } from '../tables/feeds/pinterest.js'
import { hosts, pinterest as pages } from '../tables/pages/pinterest.js'
import { definePlatform } from '../utils/platforms.js'

export const pinterest = definePlatform({
  hosts,
  feeds,
  pages,
})
