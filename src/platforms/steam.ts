import { steam as feeds } from '../feeds/steam.js'
import { hosts, steam as pages } from '../pages/steam.js'
import { definePlatform } from '../utils/platforms.js'

export const steam = definePlatform({
  hosts,
  feeds,
  pages,
})
