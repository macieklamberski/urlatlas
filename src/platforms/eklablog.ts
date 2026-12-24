import { eklablog as feeds } from '../tables/feeds/eklablog.js'
import { hosts, eklablog as pages } from '../tables/pages/eklablog.js'
import { definePlatform } from '../utils/platforms.js'

export const eklablog = definePlatform({
  hosts,
  feeds,
  pages,
})
