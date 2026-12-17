import { wix as feeds } from '../feeds/wix.js'
import { hosts, wix as pages } from '../pages/wix.js'
import { definePlatform } from '../utils/platforms.js'

export const wix = definePlatform({
  hosts,
  feeds,
  pages,
})
