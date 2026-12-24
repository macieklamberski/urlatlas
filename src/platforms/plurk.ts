import { plurk as feeds } from '../tables/feeds/plurk.js'
import { hosts, plurk as pages } from '../tables/pages/plurk.js'
import { definePlatform } from '../utils/platforms.js'

export const plurk = definePlatform({
  hosts,
  feeds,
  pages,
})
