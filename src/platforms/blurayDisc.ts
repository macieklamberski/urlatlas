import { blurayDisc as feeds } from '../tables/feeds/blurayDisc.js'
import { hosts, blurayDisc as pages } from '../tables/pages/blurayDisc.js'
import { definePlatform } from '../utils/platforms.js'

export const blurayDisc = definePlatform({
  hosts,
  feeds,
  pages,
})
