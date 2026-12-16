import { exblog as feeds } from '../feeds/exblog.js'
import { hosts, exblog as pages } from '../pages/exblog.js'
import { definePlatform } from '../utils/platforms.js'

export const exblog = definePlatform({
  hosts,
  feeds,
  pages,
})
