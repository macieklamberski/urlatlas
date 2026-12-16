import { pinterest as feeds } from '../feeds/pinterest.js'
import { hosts, pinterest as pages } from '../pages/pinterest.js'
import { definePlatform } from '../utils/platforms.js'

export const pinterest = definePlatform({
  hosts,
  feeds,
  pages,
})
