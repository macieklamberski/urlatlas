import { bigCartel as feeds } from '../tables/feeds/bigCartel.js'
import { hosts, bigCartel as pages } from '../tables/pages/bigCartel.js'
import { definePlatform } from '../utils/platforms.js'

export const bigCartel = definePlatform({
  hosts,
  feeds,
  pages,
})
