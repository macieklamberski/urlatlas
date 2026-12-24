import { devto as feeds } from '../tables/feeds/devto.js'
import { hosts, devto as pages } from '../tables/pages/devto.js'
import { definePlatform } from '../utils/platforms.js'

export const devto = definePlatform({
  hosts,
  feeds,
  pages,
})
