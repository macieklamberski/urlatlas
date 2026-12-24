import { wordpress as feeds } from '../tables/feeds/wordpress.js'
import { hosts, wordpress as pages } from '../tables/pages/wordpress.js'
import { definePlatform } from '../utils/platforms.js'

export const wordpress = definePlatform({
  hosts,
  feeds,
  pages,
})
