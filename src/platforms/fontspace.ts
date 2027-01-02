import { fontspace as feeds } from '../tables/feeds/fontspace.js'
import { hosts, fontspace as pages } from '../tables/pages/fontspace.js'
import { definePlatform } from '../utils/platforms.js'

export const fontspace = definePlatform({
  hosts,
  feeds,
  pages,
})
