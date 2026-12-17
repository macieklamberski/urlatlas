import { mataroa as feeds } from '../feeds/mataroa.js'
import { hosts, mataroa as pages } from '../pages/mataroa.js'
import { definePlatform } from '../utils/platforms.js'

export const mataroa = definePlatform({
  hosts,
  feeds,
  pages,
})
