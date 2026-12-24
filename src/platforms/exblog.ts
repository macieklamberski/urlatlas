import { exblog as feeds } from '../tables/feeds/exblog.js'
import { hosts, exblog as pages } from '../tables/pages/exblog.js'
import { definePlatform } from '../utils/platforms.js'

export const exblog = definePlatform({
  hosts,
  feeds,
  pages,
})
