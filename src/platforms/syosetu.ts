import { syosetu as feeds } from '../tables/feeds/syosetu.js'
import { hosts, syosetu as pages } from '../tables/pages/syosetu.js'
import { definePlatform } from '../utils/platforms.js'

export const syosetu = definePlatform({
  hosts,
  feeds,
  pages,
})
