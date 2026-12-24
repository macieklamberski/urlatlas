import { ivoox as feeds } from '../tables/feeds/ivoox.js'
import { hosts, ivoox as pages } from '../tables/pages/ivoox.js'
import { definePlatform } from '../utils/platforms.js'

export const ivoox = definePlatform({
  hosts,
  feeds,
  pages,
})
