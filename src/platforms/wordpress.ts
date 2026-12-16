import { wordpress as feeds } from '../feeds/wordpress.js'
import { hosts, wordpress as pages } from '../pages/wordpress.js'
import { definePlatform } from '../utils/platforms.js'

export const wordpress = definePlatform({
  hosts,
  feeds,
  pages,
})
