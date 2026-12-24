import { tender as feeds } from '../tables/feeds/tender.js'
import { hosts, tender as pages } from '../tables/pages/tender.js'
import { definePlatform } from '../utils/platforms.js'

export const tender = definePlatform({
  hosts,
  feeds,
  pages,
})
