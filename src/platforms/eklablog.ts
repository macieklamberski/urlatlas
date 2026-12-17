import { eklablog as feeds } from '../feeds/eklablog.js'
import { hosts, eklablog as pages } from '../pages/eklablog.js'
import { definePlatform } from '../utils/platforms.js'

export const eklablog = definePlatform({
  hosts,
  feeds,
  pages,
})
