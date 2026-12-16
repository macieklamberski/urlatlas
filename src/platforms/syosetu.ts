import { syosetu as feeds } from '../feeds/syosetu.js'
import { hosts, syosetu as pages } from '../pages/syosetu.js'
import { definePlatform } from '../utils/platforms.js'

export const syosetu = definePlatform({
  hosts,
  feeds,
  pages,
})
