import { hatenablog as feeds } from '../feeds/hatenablog.js'
import { hosts, hatenablog as pages } from '../pages/hatenablog.js'
import { definePlatform } from '../utils/platforms.js'

export const hatenablog = definePlatform({
  hosts,
  feeds,
  pages,
})
