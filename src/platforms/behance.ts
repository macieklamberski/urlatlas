import { behance as feeds } from '../feeds/behance.js'
import { hosts, behance as pages } from '../pages/behance.js'
import { definePlatform } from '../utils/platforms.js'

export const behance = definePlatform({
  hosts,
  feeds,
  pages,
})
