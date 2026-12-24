import { transistor as feeds } from '../tables/feeds/transistor.js'
import { hosts, transistor as pages } from '../tables/pages/transistor.js'
import { definePlatform } from '../utils/platforms.js'

export const transistor = definePlatform({
  hosts,
  feeds,
  pages,
})
