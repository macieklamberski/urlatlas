import { hubspot as feeds } from '../tables/feeds/hubspot.js'
import { hosts, hubspot as pages } from '../tables/pages/hubspot.js'
import { definePlatform } from '../utils/platforms.js'

export const hubspot = definePlatform({
  hosts,
  feeds,
  pages,
})
