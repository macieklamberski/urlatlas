import { prestocast as feeds } from '../tables/feeds/prestocast.js'
import { hosts, prestocast as pages } from '../tables/pages/prestocast.js'
import { definePlatform } from '../utils/platforms.js'

export const prestocast = definePlatform({
  hosts,
  feeds,
  pages,
})
