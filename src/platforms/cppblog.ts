import { cppblog as feeds } from '../tables/feeds/cppblog.js'
import { hosts, cppblog as pages } from '../tables/pages/cppblog.js'
import { definePlatform } from '../utils/platforms.js'

export const cppblog = definePlatform({
  hosts,
  feeds,
  pages,
})
