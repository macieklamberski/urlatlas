import { steam as feeds } from '../tables/feeds/steam.js'
import { hosts, steam as pages } from '../tables/pages/steam.js'
import { definePlatform } from '../utils/platforms.js'

export const steam = definePlatform({
  hosts,
  feeds,
  pages,
})
