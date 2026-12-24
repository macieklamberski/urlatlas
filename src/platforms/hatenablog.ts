import { hatenablog as feeds } from '../tables/feeds/hatenablog.js'
import { hosts, hatenablog as pages } from '../tables/pages/hatenablog.js'
import { definePlatform } from '../utils/platforms.js'

export const hatenablog = definePlatform({
  hosts,
  feeds,
  pages,
})
