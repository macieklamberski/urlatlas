import { douban as feeds } from '../tables/feeds/douban.js'
import { hosts, douban as pages } from '../tables/pages/douban.js'
import { definePlatform } from '../utils/platforms.js'

export const douban = definePlatform({
  hosts,
  feeds,
  pages,
})
