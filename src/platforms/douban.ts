import { douban as feeds } from '../feeds/douban.js'
import { hosts, douban as pages } from '../pages/douban.js'
import { definePlatform } from '../utils/platforms.js'

export const douban = definePlatform({
  hosts,
  feeds,
  pages,
})
