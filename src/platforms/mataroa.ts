import { mataroa as feeds } from '../tables/feeds/mataroa.js'
import { hosts, mataroa as pages } from '../tables/pages/mataroa.js'
import { definePlatform } from '../utils/platforms.js'

export const mataroa = definePlatform({
  hosts,
  feeds,
  pages,
})
