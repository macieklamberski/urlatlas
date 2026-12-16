import { cppblog as feeds } from '../feeds/cppblog.js'
import { hosts, cppblog as pages } from '../pages/cppblog.js'
import { definePlatform } from '../utils/platforms.js'

export const cppblog = definePlatform({
  hosts,
  feeds,
  pages,
})
