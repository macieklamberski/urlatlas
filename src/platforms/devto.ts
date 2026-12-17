import { devto as feeds } from '../feeds/devto.js'
import { hosts, devto as pages } from '../pages/devto.js'
import { definePlatform } from '../utils/platforms.js'

export const devto = definePlatform({
  hosts,
  feeds,
  pages,
})
