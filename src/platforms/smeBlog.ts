import { smeBlog as feeds } from '../feeds/smeBlog.js'
import { hosts, smeBlog as pages } from '../pages/smeBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const smeBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
