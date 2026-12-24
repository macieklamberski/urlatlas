import { ximalaya as feeds } from '../tables/feeds/ximalaya.js'
import { hosts, ximalaya as pages } from '../tables/pages/ximalaya.js'
import { definePlatform } from '../utils/platforms.js'

export const ximalaya = definePlatform({
  hosts,
  feeds,
  pages,
})
