import { postype as feeds } from '../tables/feeds/postype.js'
import { hosts, postype as pages } from '../tables/pages/postype.js'
import { definePlatform } from '../utils/platforms.js'

export const postype = definePlatform({
  hosts,
  feeds,
  pages,
})
