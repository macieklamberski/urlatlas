import { captivate as feeds } from '../feeds/captivate.js'
import { hosts, captivate as pages } from '../pages/captivate.js'
import { definePlatform } from '../utils/platforms.js'

export const captivate = definePlatform({
  hosts,
  feeds,
  pages,
})
