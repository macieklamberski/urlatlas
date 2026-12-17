import { ximalaya as feeds } from '../feeds/ximalaya.js'
import { hosts, ximalaya as pages } from '../pages/ximalaya.js'
import { definePlatform } from '../utils/platforms.js'

export const ximalaya = definePlatform({
  hosts,
  feeds,
  pages,
})
