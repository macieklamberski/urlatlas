import { spreaker as feeds } from '../tables/feeds/spreaker.js'
import { hosts, spreaker as pages } from '../tables/pages/spreaker.js'
import { definePlatform } from '../utils/platforms.js'

export const spreaker = definePlatform({
  hosts,
  feeds,
  pages,
})
