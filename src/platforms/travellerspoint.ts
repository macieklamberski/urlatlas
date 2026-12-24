import { travellerspoint as feeds } from '../tables/feeds/travellerspoint.js'
import { hosts, travellerspoint as pages } from '../tables/pages/travellerspoint.js'
import { definePlatform } from '../utils/platforms.js'

export const travellerspoint = definePlatform({
  hosts,
  feeds,
  pages,
})
