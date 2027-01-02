import { zesteDeSavoir as feeds } from '../tables/feeds/zesteDeSavoir.js'
import { hosts, zesteDeSavoir as pages } from '../tables/pages/zesteDeSavoir.js'
import { definePlatform } from '../utils/platforms.js'

export const zesteDeSavoir = definePlatform({
  hosts,
  feeds,
  pages,
})
