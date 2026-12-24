import { ocnk as feeds } from '../tables/feeds/ocnk.js'
import { hosts, ocnk as pages } from '../tables/pages/ocnk.js'
import { definePlatform } from '../utils/platforms.js'

export const ocnk = definePlatform({
  hosts,
  feeds,
  pages,
})
